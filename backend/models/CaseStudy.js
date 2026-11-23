import mongoose from 'mongoose';

const caseStudySchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true
    },
    platform: {
      type: String,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    metrics: [
      {
        label: String,
        value: String,
        highlight: Boolean
      }
    ]
  },
  {
    timestamps: true
  }
);

export const CaseStudy = mongoose.model('CaseStudy', caseStudySchema);
