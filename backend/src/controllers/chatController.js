const axios = require('axios');

const FARMING_ADVICE = {
  rice: 'Rice requires 2-5cm of water during vegetative stage. Watch for Rice Blast in humid conditions. Apply Tricyclazole if spotted.',
  wheat: 'Wheat needs 4-5 irrigations. Critical stages: crown root initiation, tillering, jointing, flowering, and grain filling.',
  maize: 'Maize is drought-sensitive. Water stress at tasseling stage can reduce yield by up to 50%. Apply potash for better root strength.',
  tomato: 'Tomatoes need consistent moisture. Avoid wetting leaves — use drip irrigation. Watch for Early Blight (Alternaria) and Fusarium Wilt.',
  cotton: 'Cotton needs deep, well-drained soil. Apply Boron micronutrient to prevent boll dropping. Scout for Bollworm weekly.',
};

const MULTILINGUAL_GREET = {
  en: 'Hello! I am AgriGrow AI. How can I help your farm today?',
  hi: 'नमस्ते! मैं AgriGrow AI हूँ। आज आपके खेत के लिए मैं क्या मदद कर सकता हूँ?',
  bn: 'নমস্কার! আমি AgriGrow AI। আজ আপনার খামারের জন্য কীভাবে সাহায্য করতে পারি?',
};

const getLocalResponse = (message) => {
  const lower = message.toLowerCase();
  for (const [crop, advice] of Object.entries(FARMING_ADVICE)) {
    if (lower.includes(crop)) return advice;
  }
  if (/scheme|kisan|subsidy|pmfby/.test(lower)) {
    return 'Key schemes: PM-KISAN (₹6000/year income support), PMFBY (crop insurance), Kisan Credit Card (low-interest credit). Which one would you like details on?';
  }
  if (/disease|pest|fungal|insect/.test(lower)) {
    return 'For crop disease, please use the Scan Crop feature for a photo-based diagnosis. Generally, spray Mancozeb for fungal diseases and use neem oil for pest control as an organic option.';
  }
  if (/weather|rain|temperature/.test(lower)) {
    return 'Check the Weather section on your dashboard for real-time updates and crop-specific suggestions based on the forecast.';
  }
  return 'I can help with crop diseases, fertilizer schedules, government schemes, and general farming advice. Try asking about a specific crop or problem!';
};

// POST /api/chat/message
const chatMessage = async (req, res) => {
  try {
    const { message, language = 'en', history = [] } = req.body;
    if (!message) return res.status(400).json({ success: false, message: 'Message is required' });

    let replyText;

    // Try Gemini API if key is configured
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey && geminiKey !== 'demo') {
      try {
        const geminiRes = await axios.post(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
          {
            system_instruction: {
              parts: [{ text: `You are AgriGrow AI, an expert agriculture assistant for Indian farmers. Answer ONLY farming-related questions. Keep responses concise, practical, and easy to understand. Respond in ${language === 'hi' ? 'Hindi' : language === 'bn' ? 'Bengali' : 'English'}.` }]
            },
            contents: [
              ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
              { role: 'user', parts: [{ text: message }] }
            ]
          },
          { timeout: 15000 }
        );
        replyText = geminiRes.data?.candidates?.[0]?.content?.parts?.[0]?.text || getLocalResponse(message);
      } catch (e) {
        replyText = getLocalResponse(message);
      }
    } else {
      replyText = getLocalResponse(message);
    }

    res.json({ success: true, reply: replyText, language });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/chat/greet
const greet = async (req, res) => {
  const lang = req.query.lang || 'en';
  res.json({ success: true, message: MULTILINGUAL_GREET[lang] || MULTILINGUAL_GREET.en });
};

module.exports = { chatMessage, greet };
