const Scheme = require('../models/Scheme');

// Seed data — used when DB is empty
const SCHEMES_SEED = [
  {
    name: 'PM Kisan Samman Nidhi',
    shortName: 'PM-KISAN',
    description: 'Income support of ₹6,000/year in 3 installments of ₹2,000 each to all land-holding farmer families.',
    category: 'Income Support',
    eligibility: ['Must be a land-holding farmer', 'Family income below ₹6 lakh/year', 'Not a government employee or taxpayer'],
    documents: ['Aadhaar Card', 'Land Ownership Papers (Khatauni)', 'Bank Account details', 'Mobile linked to Aadhaar'],
    benefits: ['₹2,000 every 4 months directly to bank account', 'Supports purchase of inputs like seeds and fertilizers'],
    applyUrl: 'https://pmkisan.gov.in/',
    applyMode: 'Online',
    stateSpecific: 'All India',
    isActive: true,
  },
  {
    name: 'Pradhan Mantri Fasal Bima Yojana',
    shortName: 'PMFBY',
    description: 'Comprehensive crop insurance scheme providing financial support to farmers suffering crop loss due to natural calamities, pests and diseases.',
    category: 'Insurance',
    eligibility: ['All farmers growing notified crops', 'Loanee and non-loanee both eligible', 'Covers Kharif, Rabi, and commercial crops'],
    documents: ['Aadhaar Card', 'Bank Passbook', 'Land Record (Khasra/Khatauni)', 'Sowing Certificate from Patwari'],
    benefits: ['Up to 2% premium for Kharif crops', 'Up to 1.5% for Rabi crops', '5% for Horticulture'],
    applyUrl: 'https://pmfby.gov.in/',
    applyMode: 'Both',
    stateSpecific: 'All India',
    isActive: true,
  },
  {
    name: 'Kisan Credit Card',
    shortName: 'KCC',
    description: 'Provides farmers with affordable credit for agricultural and allied activities, with a revolving credit facility.',
    category: 'Credit',
    eligibility: ['All farmers (individual or joint)', 'Tenant farmers and sharecroppers', 'SHG or JLG of farmers'],
    documents: ['Application Form', 'Identity Proof', 'Address Proof', 'Land Records', 'Passport Size Photos'],
    benefits: ['Interest rates as low as 7% (4% with subvention)', 'Flexible repayment linked to harvest', 'Up to ₹3 lakh without collateral'],
    applyUrl: 'https://www.nabard.org/content.aspx?id=591',
    applyMode: 'Offline',
    stateSpecific: 'All India',
    isActive: true,
  },
  {
    name: 'Soil Health Card Scheme',
    shortName: 'SHC',
    description: 'Provides every farmer with a Soil Health Card containing crop-wise recommendations for nutrients and fertilizers.',
    category: 'Training',
    eligibility: ['All farmers in India', 'Small and marginal farmers prioritized'],
    documents: ['Identity Proof', 'Land Record (Optional)'],
    benefits: ['Free soil testing', 'Customized fertilizer recommendations', 'Reduce input costs by 8-10%'],
    applyUrl: 'https://soilhealth.dac.gov.in/',
    applyMode: 'Both',
    stateSpecific: 'All India',
    isActive: true,
  },
];

// GET /api/schemes
const getSchemes = async (req, res) => {
  try {
    let schemes = [];
    try {
      schemes = await Scheme.find({ isActive: true });
    } catch (e) { /* DB offline */ }

    if (schemes.length === 0) schemes = SCHEMES_SEED;

    const { category, search } = req.query;
    if (category) schemes = schemes.filter(s => s.category === category);
    if (search) {
      const term = search.toLowerCase();
      schemes = schemes.filter(s =>
        s.name.toLowerCase().includes(term) ||
        s.description.toLowerCase().includes(term)
      );
    }

    res.json({ success: true, schemes });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/schemes/check-eligibility
const checkEligibility = async (req, res) => {
  try {
    const { isLandHolder, incomeCategory, isGovEmployee, cropType, hasBankAccount } = req.body;
    const results = [];

    SCHEMES_SEED.forEach(scheme => {
      let eligible = true;
      let reasons = [];

      if (scheme.shortName === 'PM-KISAN') {
        if (!isLandHolder) { eligible = false; reasons.push('You must be a land-holding farmer.'); }
        if (isGovEmployee) { eligible = false; reasons.push('Government employees are not eligible.'); }
        if (incomeCategory === 'high') { eligible = false; reasons.push('Income exceeds ₹6 lakh/year limit.'); }
        if (!hasBankAccount) { reasons.push('Open a bank account to receive benefits.'); }
      }
      if (scheme.shortName === 'PMFBY') {
        if (!cropType) { eligible = false; reasons.push('Must grow a notified crop to apply.'); }
      }
      if (scheme.shortName === 'KCC') {
        if (!hasBankAccount) reasons.push('A bank account is required to apply for KCC.');
      }

      results.push({ scheme: scheme.shortName, name: scheme.name, eligible, reasons });
    });

    res.json({ success: true, results });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getSchemes, checkEligibility };
