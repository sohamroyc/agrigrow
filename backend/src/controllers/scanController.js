const axios = require('axios');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// In-memory scan results (when DB is offline)
const memScans = [];

const isDBConnected = () => {
  try {
    const mongoose = require('mongoose');
    return mongoose.connection.readyState === 1;
  } catch { return false; }
};

// Local disk storage for uploaded images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../../uploads');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname.replace(/\s/g, '_')}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (/image\/(jpeg|jpg|png|webp)/.test(file.mimetype)) cb(null, true);
    else cb(new Error('Only JPEG/PNG/WebP images allowed'));
  },
}).single('image');

// Pick a random disease from the mock set for realistic demo results
const MOCK_DISEASES = [
  { diseaseName: 'Rice Blast', severity: 'High', confidence: 87.3, isHealthy: false,
    treatments: ['Apply Tricyclazole 75% WP at 120g/acre.', 'Drain field to reduce humidity.', 'Avoid excess nitrogen fertilizer.'],
    explanation: 'Diamond-shaped lesions with gray centers and brown margins detected — primary indicators of Magnaporthe oryzae (Rice Blast fungus).' },
  { diseaseName: 'Bacterial Leaf Blight', severity: 'Medium', confidence: 79.5, isHealthy: false,
    treatments: ['Apply Blitox 50 copper bactericide at 500g/acre.', 'Drain fields in early morning to reduce humidity.'],
    explanation: 'Yellow-to-white lesions starting from leaf edges with water-soaked appearance consistent with Xanthomonas oryzae infection.' },
  { diseaseName: 'Healthy', severity: 'None', confidence: 94.1, isHealthy: true,
    treatments: ['Continue current management.', 'Monitor every 7 days.'],
    explanation: 'Uniform green coloration with no lesions detected. Plant appears healthy.' },
  { diseaseName: 'Tomato Early Blight', severity: 'Medium', confidence: 82.0, isHealthy: false,
    treatments: ['Spray Chlorothalonil at 2g/L every 7-10 days.', 'Remove lower infected leaves promptly.'],
    explanation: 'Concentric ring lesions on older lower leaves — characteristic pattern of Alternaria solani (Early Blight).' },
];

const getMockResult = (cropType) => {
  const dice = Math.random();
  if (dice < 0.3) return MOCK_DISEASES[2]; // 30% healthy
  const diseased = MOCK_DISEASES.filter(d => !d.isHealthy);
  return diseased[Math.floor(Math.random() * diseased.length)];
};

// POST /api/scan/analyze
const analyzeImage = async (req, res) => {
  upload(req, res, async (err) => {
    if (err) return res.status(400).json({ success: false, message: err.message });
    if (!req.file) return res.status(400).json({ success: false, message: 'No image uploaded' });

    const imageUrl = `/uploads/${req.file.filename}`;
    const cropType = req.body.cropType || 'unknown';
    let aiData;
    let note = null;

    // Try Python AI service
    try {
      const aiResponse = await axios.post(
        `${process.env.AI_SERVICE_URL || 'http://localhost:8000'}/predict`,
        { image_path: req.file.path, crop_type: cropType },
        { timeout: 20000 }
      );
      aiData = aiResponse.data;
    } catch {
      // Fallback mock
      console.warn('AI service offline — using mock result');
      const mock = getMockResult(cropType);
      aiData = { ...mock, disease_name: mock.diseaseName, grad_cam_url: '', is_healthy: mock.isHealthy };
      note = 'AI service offline — demo result shown';
    }

    const resultData = {
      _id: `scan_${Date.now()}`,
      userId: req.user._id || req.user.id,
      imageUrl,
      originalImageName: req.file.originalname,
      diseaseName: aiData.disease_name || aiData.diseaseName,
      severity: aiData.severity,
      confidence: aiData.confidence,
      treatments: aiData.treatments,
      explanation: aiData.explanation,
      gradCamUrl: aiData.grad_cam_url || '',
      cropType,
      isHealthy: aiData.is_healthy || aiData.isHealthy || false,
      createdAt: new Date().toISOString(),
    };

    // Save to DB if connected, else memory
    try {
      if (isDBConnected()) {
        const ScanResult = require('../models/ScanResult');
        const saved = await ScanResult.create(resultData);
        return res.json({ success: true, result: saved, note });
      }
    } catch { /* fall through to memory */ }

    memScans.unshift(resultData);
    res.json({ success: true, result: resultData, note: note || 'Saved in memory (no database)' });
  });
};

// GET /api/scan/history
const getHistory = async (req, res) => {
  try {
    if (isDBConnected()) {
      const ScanResult = require('../models/ScanResult');
      const results = await ScanResult.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(20);
      return res.json({ success: true, results });
    }
    // In-memory fallback
    const userId = req.user._id || req.user.id;
    const results = memScans.filter(s => s.userId === userId).slice(0, 20);
    res.json({ success: true, results });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { analyzeImage, getHistory };
