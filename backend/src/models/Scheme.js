const mongoose = require('mongoose');

const schemeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  shortName: { type: String },
  description: { type: String, required: true },
  category: { type: String, enum: ['Insurance', 'Subsidy', 'Income Support', 'Credit', 'Training', 'Other'] },
  eligibility: [{ type: String }],
  documents: [{ type: String }],
  benefits: [{ type: String }],
  applyUrl: { type: String },
  applyMode: { type: String, enum: ['Online', 'Offline', 'Both'], default: 'Both' },
  stateSpecific: { type: String, default: 'All India' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Scheme', schemeSchema);
