import { ScopeQuote } from '../models/ScopeQuote.js';
import { getDbStatus } from '../config/db.js';
import { memoryStore } from '../store/memoryStore.js';

export const calculateScope = (req, res) => {
  const { reels = 12, longForm = 2, shoots = 1, smmTier = 'dedicated' } = req.body;

  const numReels = Math.max(0, Math.min(30, parseInt(reels, 10) || 0));
  const numLongForm = Math.max(0, Math.min(10, parseInt(longForm, 10) || 0));
  const numShoots = Math.max(0, Math.min(10, parseInt(shoots, 10) || 0));

  let totalInr = 0;
  totalInr += numReels * 2800;
  totalInr += numLongForm * 8500;
  totalInr += numShoots * 25000;

  let smmPrice = 0;
  let smmLabel = 'No SMM Included';
  if (smmTier === 'half') {
    smmPrice = 22000;
    smmLabel = 'Half-Time Growth Strategist';
  } else if (smmTier === 'dedicated') {
    smmPrice = 45000;
    smmLabel = 'Dedicated Full-Time SMM';
  } else if (smmTier === 'growth-lead') {
    smmPrice = 75000;
    smmLabel = 'Full-Stack Growth Lead + Sponsorship Agent';
  }
  totalInr += smmPrice;

  const baseViewsMin = (numReels * 85000) + (numLongForm * 40000);
  const baseViewsMax = (numReels * 350000) + (numLongForm * 180000);
  const viewsCapacity = `${(baseViewsMin / 1000000).toFixed(1)}M - ${(baseViewsMax / 1000000).toFixed(1)}M Views`;

  const totalUsd = Math.round(totalInr / 86);

  let sla = '⚡ Guaranteed 48H First Cut Turnaround';
  if (numReels > 16 || numLongForm > 4) {
    sla = '⚡ Dedicated 24H Turnaround Pod (2 Editors + 1 Lead)';
  }

  const waMessage = encodeURIComponent(
    `Hi PULAA∞ team! I just built a custom Creator Scope on your website:\n` +
    `• ${numReels} Viral Reels/Shorts\n` +
    `• ${numLongForm} Long-form Videos\n` +
    `• ${numShoots} Production Shoot Days\n` +
    `• SMM Level: ${smmLabel}\n` +
    `Estimated Retainer: ₹${totalInr.toLocaleString('en-IN')} / mo (~$${totalUsd} USD).\n` +
    `Can we jump on a discovery call?`
  );

  const whatsappUrl = `https://wa.me/919876543210?text=${waMessage}`;

  return res.json({
    success: true,
    data: {
      reels: numReels,
      longForm: numLongForm,
      shoots: numShoots,
      smmTier,
      smmLabel,
      smmPrice,
      totalInr,
      formattedInr: `₹${totalInr.toLocaleString('en-IN')}`,
      totalUsd,
      formattedUsd: `~ $${totalUsd.toLocaleString('en-US')} USD / mo`,
      viewsCapacity,
      sla,
      whatsappUrl
    }
  });
};

export const saveQuote = async (req, res) => {
  try {
    const { reels, longForm, shoots, smmTier, totalInr, totalUsd, viewsCapacity, sla, clientName, clientHandle, phone } = req.body;

    const quoteData = {
      reels: Number(reels) || 12,
      longForm: Number(longForm) || 2,
      shoots: Number(shoots) || 1,
      smmTier: smmTier || 'dedicated',
      totalInr: Number(totalInr) || 0,
      totalUsd: Number(totalUsd) || 0,
      viewsCapacity: viewsCapacity || '',
      sla: sla || '',
      clientName: clientName || '',
      clientHandle: clientHandle || '',
      phone: phone || ''
    };

    const { connected } = getDbStatus();

    if (connected) {
      const saved = await ScopeQuote.create(quoteData);
      return res.status(201).json({ success: true, message: 'Quote saved successfully', data: saved });
    } else {
      const saved = { _id: 'quote-' + Date.now(), ...quoteData, createdAt: new Date().toISOString() };
      memoryStore.quotes.unshift(saved);
      return res.status(201).json({ success: true, message: 'Quote saved successfully', data: saved });
    }
  } catch (error) {
    console.error('Error saving quote:', error);
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
