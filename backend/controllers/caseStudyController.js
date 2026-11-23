import { CaseStudy } from '../models/CaseStudy.js';
import { getDbStatus } from '../config/db.js';
import { memoryStore } from '../store/memoryStore.js';

export const getCaseStudies = async (req, res) => {
  try {
    const { connected } = getDbStatus();
    if (connected) {
      let cases = await CaseStudy.find({});
      if (cases.length === 0) {
        const { initialCaseStudies } = await import('../store/memoryStore.js');
        await CaseStudy.insertMany(initialCaseStudies.map(({ _id, ...rest }) => rest));
        cases = await CaseStudy.find({});
      }
      return res.json({ success: true, count: cases.length, data: cases });
    } else {
      return res.json({ success: true, count: memoryStore.caseStudies.length, data: memoryStore.caseStudies });
    }
  } catch (error) {
    console.error('Error fetching case studies:', error);
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
