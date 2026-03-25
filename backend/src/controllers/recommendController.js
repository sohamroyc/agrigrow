const RECOMMENDATION_DB = {
  rice: {
    loamy: {
      fertilizer: 'Apply NPK 20-20-20 at 50kg/acre. Top-dress with Urea (40kg/acre) 3 weeks after transplant.',
      irrigation: 'Maintain 2-5cm standing water during vegetative stage. Drain 10 days before harvest.',
      harvestTime: '110-130 days after sowing depending on variety.',
      tips: ['Use certified seeds for best yield', 'Monitor for Rice Blast after rain', 'Apply Zinc Sulphate if soil is deficient'],
    },
    clay: {
      fertilizer: 'Apply NPK 14-35-14 as basal dose. Reduce Nitrogen to prevent lodging.',
      irrigation: 'Clay retains water — reduce irrigation frequency. Ensure drainage channels are clear.',
      harvestTime: '120-140 days after sowing.',
      tips: ['Raised bed planting recommended', 'Watch for stem borer in humid periods'],
    },
  },
  wheat: {
    loamy: {
      fertilizer: 'Base dose: DAP 50kg/acre + Urea 30kg/acre. Top-dress with Urea 30kg/acre at tillering.',
      irrigation: 'Critical irrigations at Crown Root Initiation, Tillering, and Grain Filling stages.',
      harvestTime: '100-115 days after sowing.',
      tips: ['Sow between Nov 15 – Dec 15 for best results', 'Avoid dense sowing to prevent rust diseases'],
    },
  },
  maize: {
    sandy: {
      fertilizer: 'Apply 60:40:20 kg/acre NPK. Sandy soils need split Nitrogen application.',
      irrigation: 'Frequent, light irrigation. Critical at knee-high, tasseling, and grain fill stages.',
      harvestTime: '90-110 days after sowing.',
      tips: ['Mulch to conserve moisture in droughts', 'Watch for Fall Armyworm — early detection is key'],
    },
  },
};

// Explainability reason generator
const explainReason = (crop, soil, weather) => {
  const reasons = [];
  if (soil === 'Loamy') reasons.push('Loamy soil has ideal nutrient retention, so balanced NPK is recommended.');
  if (soil === 'Sandy') reasons.push('Sandy soil drains fast — high-frequency irrigation and split fertilizer applications prevent leaching.');
  if (soil === 'Clay') reasons.push('Clay soil retains water; reduced irrigation prevents root rot.');
  if (weather?.humidity > 80) reasons.push('High humidity forecast — watch for fungal disease. Reduce irrigation temporarily.');
  if (weather?.temp > 35) reasons.push('Heatwave conditions — increase irrigation and avoid herbicide spraying.');
  return reasons.length > 0 ? reasons : ['Standard best-practice recommendations applied for this crop-soil combination.'];
};

// POST /api/recommend
const getRecommendation = async (req, res) => {
  try {
    const { cropType, soilType, location, weather } = req.body;

    if (!cropType || !soilType) {
      return res.status(400).json({ success: false, message: 'cropType and soilType are required' });
    }

    const cropKey = cropType.toLowerCase();
    const soilKey = soilType.toLowerCase();

    const cropData = RECOMMENDATION_DB[cropKey];
    const reco = cropData?.[soilKey] || cropData?.['loamy'] || {
      fertilizer: 'Consult local Krishi Vigyan Kendra (KVK) for specific soil test recommendations.',
      irrigation: 'Maintain adequate moisture during critical growth stages.',
      harvestTime: 'Varies by variety — check seed packet instructions.',
      tips: ['Get a soil test done for accurate recommendations', 'Use certified disease-free seeds'],
    };

    const explanation = explainReason(cropKey, soilType, weather);

    res.json({
      success: true,
      recommendation: {
        cropType,
        soilType,
        ...reco,
        explanation,
        generatedAt: new Date().toISOString(),
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getRecommendation };
