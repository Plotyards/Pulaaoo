import { Talent } from '../models/Talent.js';
import { getDbStatus } from '../config/db.js';
import { memoryStore } from '../store/memoryStore.js';

export const getTalents = async (req, res) => {
  try {
    const { category } = req.query;
    const { connected } = getDbStatus();

    if (connected) {
      const filter = {};
      if (category && category !== 'all') {
        filter.categories = { $in: [category] };
      }
      let talents = await Talent.find(filter).sort({ featured: -1, createdAt: 1 });
      if (talents.length === 0 && (!category || category === 'all')) {
        // Auto-seed if empty
        const { initialTalents } = await import('../store/memoryStore.js');
        await Talent.insertMany(initialTalents.map(({ _id, ...rest }) => rest));
        talents = await Talent.find({});
      }
      return res.json({ success: true, count: talents.length, data: talents });
    } else {
      let list = memoryStore.talents;
      if (category && category !== 'all') {
        list = list.filter(t => t.categories.includes(category));
      }
      return res.json({ success: true, count: list.length, data: list });
    }
  } catch (error) {
    console.error('Error fetching talents:', error);
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

export const getTalentById = async (req, res) => {
  try {
    const { id } = req.params;
    const { connected } = getDbStatus();

    if (connected) {
      const talent = await Talent.findById(id);
      if (!talent) return res.status(404).json({ success: false, message: 'Talent not found' });
      return res.json({ success: true, data: talent });
    } else {
      const talent = memoryStore.talents.find(t => t._id === id);
      if (!talent) return res.status(404).json({ success: false, message: 'Talent not found' });
      return res.json({ success: true, data: talent });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

export const createTalent = async (req, res) => {
  try {
    const { name, initials, role, categories, badge, bio, stats, deliverables } = req.body;
    if (!name || !role) {
      return res.status(400).json({ success: false, message: 'Name and role are required' });
    }

    const talentData = {
      name,
      initials: initials || name.substring(0, 2).toUpperCase(),
      role,
      categories: categories || ['all'],
      badge: badge || 'TOP 1% VETTED',
      bio: bio || '',
      stats: stats || { metric1Value: '4.0x', metric1Label: 'Growth', metric2Value: '90%', metric2Label: 'Retention' },
      deliverables: deliverables || ['30-Day Content Roadmap', 'Daily Hook Mining', 'DM Triage']
    };

    const { connected } = getDbStatus();
    if (connected) {
      const saved = await Talent.create(talentData);
      return res.status(201).json({ success: true, data: saved });
    } else {
      const saved = { _id: 'talent-' + Date.now(), ...talentData };
      memoryStore.talents.push(saved);
      return res.status(201).json({ success: true, data: saved });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
