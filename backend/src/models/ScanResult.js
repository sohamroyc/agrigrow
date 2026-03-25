const mongoose = require('mongoose');

const scanResultSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  imageUrl: { type: String, required: true },
  originalImageName: String,
  diseaseName: { type: String, required: true },
  severity: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], default: 'Medium' },
  confidence: { type: Number, min: 0, max: 100 },
  treatments: [{ type: String }],
  explanation: { type: String },
  gradCamUrl: { type: String },
  cropType: { type: String },
  isHealthy: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('ScanResult', scanResultSchema);
