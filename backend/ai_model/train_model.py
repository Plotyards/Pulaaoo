"""
Pulaaoo Custom Hinglish/English AI Chatbot Model Trainer
---------------------------------------------------------
Trains a 2-Layer Neural Network (MLP with ReLU + Softmax + Adam optimizer)
over Word (1-2 gram) + Character (3-4 gram) TF-IDF features using NumPy.
Exports the trained weights and vocabulary to pulaaoo_model.json for
zero-dependency, sub-millisecond inference in Node.js.
"""

import json
import math
import re
from pathlib import Path
import numpy as np


BASE_DIR = Path(__file__).resolve().parent
DATASET_PATH = BASE_DIR / "dataset.json"
MODEL_OUTPUT_PATH = BASE_DIR / "pulaaoo_model.json"
REPORT_OUTPUT_PATH = BASE_DIR / "training_report.json"


def normalize_text(text: str) -> str:
    text = text.lower().strip()
    text = re.sub(r"[^a-z0-9\s₹]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def extract_tokens(text: str) -> list[str]:
    norm = normalize_text(text)
    words = norm.split() if norm else []
    tokens = []

    # Word unigrams
    for w in words:
        tokens.append(f"w:{w}")

    # Word bigrams
    for i in range(len(words) - 1):
        tokens.append(f"b:{words[i]}_{words[i + 1]}")

    # Character 3-grams and 4-grams within each word (handles Hinglish spelling variants & typos)
    for w in words:
        padded = f"^{w}$"
        for n in (3, 4):
            for i in range(max(0, len(padded) - n + 1)):
                tokens.append(f"c{n}:{padded[i:i + n]}")

    return tokens


def build_tfidf_vocab(texts: list[str]) -> tuple[dict[str, int], np.ndarray]:
    doc_freq: dict[str, int] = {}
    num_docs = len(texts)

    for text in texts:
        unique_tokens = set(extract_tokens(text))
        for tok in unique_tokens:
            doc_freq[tok] = doc_freq.get(tok, 0) + 1

    # Keep word unigrams (df >= 1) and bigrams/char n-grams (df >= 2) to reduce noise & model size
    kept_tokens = sorted(
        tok for tok, df in doc_freq.items()
        if tok.startswith("w:") or df >= 2
    )
    vocab = {tok: idx for idx, tok in enumerate(kept_tokens)}
    idf = np.zeros(len(vocab), dtype=np.float32)
    for tok, idx in vocab.items():
        idf[idx] = math.log((1.0 + num_docs) / (1.0 + doc_freq[tok])) + 1.0

    return vocab, idf


def vectorize(texts: list[str], vocab: dict[str, int], idf: np.ndarray) -> np.ndarray:
    X = np.zeros((len(texts), len(vocab)), dtype=np.float32)
    for row_idx, text in enumerate(texts):
        tokens = extract_tokens(text)
        if not tokens:
            continue
        counts: dict[int, int] = {}
        for tok in tokens:
            if tok in vocab:
                col_idx = vocab[tok]
                counts[col_idx] = counts.get(col_idx, 0) + 1
        for col_idx, cnt in counts.items():
            # Sublinear TF * IDF
            X[row_idx, col_idx] = (1.0 + math.log(cnt)) * idf[col_idx]

        norm = np.linalg.norm(X[row_idx])
        if norm > 0:
            X[row_idx] /= norm

    return X


def softmax(logits: np.ndarray) -> np.ndarray:
    shifted = logits - np.max(logits, axis=1, keepdims=True)
    exp_vals = np.exp(shifted)
    return exp_vals / np.sum(exp_vals, axis=1, keepdims=True)


def train_mlp(
    X_train: np.ndarray,
    y_train: np.ndarray,
    num_classes: int,
    hidden_dim: int = 64,
    epochs: int = 280,
    lr: float = 0.015,
    l2_reg: float = 3e-4,
    seed: int = 42,
    verbose: bool = True,
) -> dict:
    rng = np.random.default_rng(seed)
    input_dim = X_train.shape[1]

    # Xavier/He initialization
    W1 = (rng.standard_normal((input_dim, hidden_dim)) * math.sqrt(2.0 / input_dim)).astype(np.float32)
    b1 = np.zeros((1, hidden_dim), dtype=np.float32)
    W2 = (rng.standard_normal((hidden_dim, num_classes)) * math.sqrt(1.0 / hidden_dim)).astype(np.float32)
    b2 = np.zeros((1, num_classes), dtype=np.float32)

    params = [W1, b1, W2, b2]
    m = [np.zeros_like(p) for p in params]
    v = [np.zeros_like(p) for p in params]
    beta1, beta2, eps = 0.9, 0.999, 1e-8

    num_samples = X_train.shape[0]
    y_onehot = np.eye(num_classes, dtype=np.float32)[y_train]
    loss_history = []

    for epoch in range(1, epochs + 1):
        # Forward pass
        z1 = X_train @ W1 + b1
        a1 = np.maximum(0.0, z1)  # ReLU
        logits = a1 @ W2 + b2
        probs = softmax(logits)

        # Cross-entropy + L2 loss
        correct_probs = np.clip(probs[np.arange(num_samples), y_train], 1e-7, 1.0)
        ce_loss = -np.mean(np.log(correct_probs))
        reg_loss = 0.5 * l2_reg * (np.sum(W1 * W1) + np.sum(W2 * W2))
        total_loss = float(ce_loss + reg_loss)
        loss_history.append(total_loss)

        # Backpropagation
        dlogits = (probs - y_onehot) / num_samples
        dW2 = a1.T @ dlogits + l2_reg * W2
        db2 = np.sum(dlogits, axis=0, keepdims=True)

        da1 = dlogits @ W2.T
        dz1 = da1 * (z1 > 0)
        dW1 = X_train.T @ dz1 + l2_reg * W1
        db1 = np.sum(dz1, axis=0, keepdims=True)

        grads = [dW1, db1, dW2, db2]

        # Adam update
        for i, (p, g) in enumerate(zip(params, grads)):
            m[i] = beta1 * m[i] + (1.0 - beta1) * g
            v[i] = beta2 * v[i] + (1.0 - beta2) * (g * g)
            m_hat = m[i] / (1.0 - beta1 ** epoch)
            v_hat = v[i] / (1.0 - beta2 ** epoch)
            p -= lr * m_hat / (np.sqrt(v_hat) + eps)

        if verbose and (epoch % 70 == 0 or epoch == 1 or epoch == epochs):
            preds = np.argmax(probs, axis=1)
            acc = float(np.mean(preds == y_train)) * 100.0
            print(f"  Epoch {epoch:3d}/{epochs} | Loss: {total_loss:.4f} | Train Acc: {acc:.2f}%")

    return {
        "W1": W1,
        "b1": b1,
        "W2": W2,
        "b2": b2,
        "final_loss": loss_history[-1],
    }


def predict(model: dict, X: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    a1 = np.maximum(0.0, X @ model["W1"] + model["b1"])
    logits = a1 @ model["W2"] + model["b2"]
    probs = softmax(logits)
    preds = np.argmax(probs, axis=1)
    confs = np.max(probs, axis=1)
    return preds, confs


def stratified_split(texts: list[str], labels: list[int], val_ratio: float = 0.2, seed: int = 42):
    rng = np.random.default_rng(seed)
    by_class: dict[int, list[int]] = {}
    for idx, lbl in enumerate(labels):
        by_class.setdefault(lbl, []).append(idx)

    train_idx, val_idx = [], []
    for lbl, indices in by_class.items():
        indices = list(indices)
        rng.shuffle(indices)
        n_val = max(1, int(round(len(indices) * val_ratio)))
        val_idx.extend(indices[:n_val])
        train_idx.extend(indices[n_val:])

    return (
        [texts[i] for i in train_idx],
        np.array([labels[i] for i in train_idx], dtype=np.int64),
        [texts[i] for i in val_idx],
        np.array([labels[i] for i in val_idx], dtype=np.int64),
    )


def main():
    print("Loading dataset from:", DATASET_PATH)
    with open(DATASET_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)

    intents = data["intents"]
    labels_list = [intent["tag"] for intent in intents]
    label_to_idx = {tag: i for i, tag in enumerate(labels_list)}

    texts = []
    y_all = []
    intent_metadata = {}

    for intent in intents:
        tag = intent["tag"]
        intent_metadata[tag] = {
            "responses": intent["responses"],
            "suggestedServiceId": intent.get("suggestedServiceId"),
            "quickPrompts": intent.get("quickPrompts", []),
        }
        for ex in intent["examples"]:
            texts.append(ex)
            y_all.append(label_to_idx[tag])

    print(f"Dataset loaded: {len(texts)} examples across {len(labels_list)} intents.")

    # Step 1: Stratified 80/20 Validation Evaluation
    print("\n[1/2] Running Stratified 80/20 Validation...")
    tr_texts, y_tr, val_texts, y_val = stratified_split(texts, y_all, val_ratio=0.2, seed=42)
    val_vocab, val_idf = build_tfidf_vocab(tr_texts)
    X_tr = vectorize(tr_texts, val_vocab, val_idf)
    X_val = vectorize(val_texts, val_vocab, val_idf)

    val_model = train_mlp(X_tr, y_tr, num_classes=len(labels_list), verbose=False)
    val_preds, val_confs = predict(val_model, X_val)
    val_accuracy = float(np.mean(val_preds == y_val)) * 100.0
    print(f"  Validation Accuracy ({len(val_texts)} unseen samples): {val_accuracy:.2f}%")

    # Step 2: Train Final Production Model on 100% of Dataset
    print("\n[2/2] Training Final Production Neural Network on full dataset...")
    vocab, idf = build_tfidf_vocab(texts)
    X_all = vectorize(texts, vocab, idf)
    y_all_np = np.array(y_all, dtype=np.int64)

    final_model = train_mlp(X_all, y_all_np, num_classes=len(labels_list), verbose=True)
    full_preds, _ = predict(final_model, X_all)
    train_accuracy = float(np.mean(full_preds == y_all_np)) * 100.0

    # Export model to JSON for Node.js inference
    export_payload = {
        "modelName": "Pulaaoo-Hinglish-MLP-v1",
        "architecture": {
            "inputDim": int(X_all.shape[1]),
            "hiddenDim": 64,
            "numClasses": len(labels_list),
            "features": "Word(1-2) + Subword Char(3-4) Sublinear TF-IDF",
        },
        "metrics": {
            "validationAccuracy": round(val_accuracy, 2),
            "trainAccuracy": round(train_accuracy, 2),
            "numExamples": len(texts),
            "numIntents": len(labels_list),
        },
        "labels": labels_list,
        "vocab": vocab,
        "idf": np.round(idf, 5).tolist(),
        "weights": {
            "W1": np.round(final_model["W1"], 5).tolist(),
            "b1": np.round(final_model["b1"][0], 5).tolist(),
            "W2": np.round(final_model["W2"], 5).tolist(),
            "b2": np.round(final_model["b2"][0], 5).tolist(),
        },
        "intents": intent_metadata,
    }

    with open(MODEL_OUTPUT_PATH, "w", encoding="utf-8") as f:
        json.dump(export_payload, f, ensure_ascii=False)

    report = {
        "modelName": export_payload["modelName"],
        "architecture": export_payload["architecture"],
        "metrics": export_payload["metrics"],
        "finalLoss": round(final_model["final_loss"], 5),
    }
    with open(REPORT_OUTPUT_PATH, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2)

    print(f"\nModel saved to: {MODEL_OUTPUT_PATH} ({MODEL_OUTPUT_PATH.stat().st_size / 1024:.1f} KB)")
    print(f"Training report saved to: {REPORT_OUTPUT_PATH}")


if __name__ == "__main__":
    main()
