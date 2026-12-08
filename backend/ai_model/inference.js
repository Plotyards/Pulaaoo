import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const MODEL_PATH = path.join(__dirname, 'pulaaoo_model.json');

let cachedModel = null;
let cachedMtimeMs = 0;
let lastStatCheck = 0;

export const loadTrainedModel = () => {
  const now = Date.now();
  if (!cachedModel || now - lastStatCheck > 5000) {
    lastStatCheck = now;
    const mtimeMs = fs.statSync(MODEL_PATH).mtimeMs;
    if (!cachedModel || mtimeMs !== cachedMtimeMs) {
      const raw = fs.readFileSync(MODEL_PATH, 'utf-8');
      cachedModel = JSON.parse(raw);
      cachedMtimeMs = mtimeMs;
    }
  }
  return cachedModel;
};

const normalizeText = (text) => {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s₹]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
};

const extractTokens = (text) => {
  const norm = normalizeText(text);
  const words = norm ? norm.split(' ') : [];
  const tokens = [];

  // Word unigrams
  for (const w of words) {
    tokens.push(`w:${w}`);
  }

  // Word bigrams
  for (let i = 0; i < words.length - 1; i++) {
    tokens.push(`b:${words[i]}_${words[i + 1]}`);
  }

  // Subword character 3-grams and 4-grams
  for (const w of words) {
    const padded = `^${w}$`;
    for (const n of [3, 4]) {
      for (let i = 0; i <= padded.length - n; i++) {
        tokens.push(`c${n}:${padded.slice(i, i + n)}`);
      }
    }
  }

  return tokens;
};

const vectorize = (text, vocab, idf) => {
  const dim = idf.length;
  const vec = new Float32Array(dim);
  const tokens = extractTokens(text);
  if (!tokens.length) return vec;

  const counts = new Map();
  for (const tok of tokens) {
    const idx = vocab[tok];
    if (idx !== undefined) {
      counts.set(idx, (counts.get(idx) || 0) + 1);
    }
  }

  let normSq = 0;
  for (const [idx, cnt] of counts.entries()) {
    const val = (1.0 + Math.log(cnt)) * idf[idx];
    vec[idx] = val;
    normSq += val * val;
  }

  const norm = Math.sqrt(normSq);
  if (norm > 0) {
    for (const idx of counts.keys()) {
      vec[idx] /= norm;
    }
  }

  return vec;
};

const softmax = (logits) => {
  let maxLogit = -Infinity;
  for (let i = 0; i < logits.length; i++) {
    if (logits[i] > maxLogit) maxLogit = logits[i];
  }
  const exps = new Float32Array(logits.length);
  let sum = 0;
  for (let i = 0; i < logits.length; i++) {
    const e = Math.exp(logits[i] - maxLogit);
    exps[i] = e;
    sum += e;
  }
  for (let i = 0; i < logits.length; i++) {
    exps[i] /= sum;
  }
  return exps;
};

/**
 * Runs the trained 2-layer MLP neural network on the input message.
 * @param {string} message
 * @param {string} creatorName
 * @returns {{
 *   intent: string,
 *   confidence: number,
 *   reply: string,
 *   suggestedServiceId: string | null,
 *   quickPrompts: string[],
 *   modelName: string
 * }}
 */
export const predictWithTrainedModel = (message, creatorName = 'Creator') => {
  const model = loadTrainedModel();
  const { vocab, idf, weights, labels, intents, modelName } = model;
  const { W1, b1, W2, b2 } = weights;

  const x = vectorize(message, vocab, idf);
  const hiddenDim = b1.length;
  const numClasses = b2.length;

  // Layer 1: ReLU(x @ W1 + b1)
  const a1 = new Float32Array(hiddenDim);
  for (let j = 0; j < hiddenDim; j++) {
    let sum = b1[j];
    for (let i = 0; i < x.length; i++) {
      if (x[i] !== 0) {
        sum += x[i] * W1[i][j];
      }
    }
    a1[j] = sum > 0 ? sum : 0;
  }

  // Layer 2: a1 @ W2 + b2
  const logits = new Float32Array(numClasses);
  for (let k = 0; k < numClasses; k++) {
    let sum = b2[k];
    for (let j = 0; j < hiddenDim; j++) {
      if (a1[j] !== 0) {
        sum += a1[j] * W2[j][k];
      }
    }
    logits[k] = sum;
  }

  const probs = softmax(logits);
  let bestIdx = 0;
  let bestConf = probs[0];
  for (let k = 1; k < numClasses; k++) {
    if (probs[k] > bestConf) {
      bestConf = probs[k];
      bestIdx = k;
    }
  }

  const predictedTag = labels[bestIdx];
  // Across 35+ intents, 0.30 is >10x uniform baseline; below that, use friendly general_fallback
  const fallbackTag = intents['general_fallback'] ? 'general_fallback' : 'out_of_scope';
  const finalTag = bestConf < 0.30 ? fallbackTag : predictedTag;
  const meta = intents[finalTag] || intents[fallbackTag];
  const responses = meta.responses || ['Main aapki help ke liye ready hoon!'];
  const template = responses[Math.floor(Math.random() * responses.length)];
  const reply = template.replace(/\{name\}/g, creatorName);

  return {
    intent: finalTag,
    confidence: Number(bestConf.toFixed(4)),
    reply,
    suggestedServiceId: meta.suggestedServiceId || null,
    quickPrompts: meta.quickPrompts || [],
    modelName
  };
};
