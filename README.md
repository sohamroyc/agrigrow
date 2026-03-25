# 🌱 AgriGrow AI — Full-Stack AI Agriculture Platform

> An AI-powered agriculture web application designed for small-scale farmers in India.
> Addresses research gaps: farmer-centric AI, explainability, lightweight models, offline support.

---

## 📁 Project Structure

```
AGRIGROW2/
├── src/                  ← React Frontend (Vite + Tailwind CSS)
│   ├── pages/            ← All page components
│   ├── components/       ← Shared UI components (Layout, Sidebar, Nav)
│   ├── context/          ← AuthContext (JWT)
│   └── services/         ← Axios API client
├── backend/              ← Node.js + Express REST API
│   ├── src/
│   │   ├── routes/       ← API route definitions
│   │   ├── controllers/  ← Business logic
│   │   ├── models/       ← MongoDB (Mongoose) schemas
│   │   ├── middleware/   ← Auth (JWT)
│   │   └── config/       ← DB connection
│   └── server.js
├── ai/                   ← Python Flask AI Microservice
│   ├── app.py
│   ├── routes/           ← /predict, /recommend, /chat endpoints
│   ├── services/         ← Model inference engine
│   ├── train/            ← MobileNetV2 training script
│   └── requirements.txt
└── README.md
```

---

## 🚀 Quick Start

### 1. Frontend (React)

```bash
cd AGRIGROW2
npm install
npm run dev
# Open http://localhost:5173
```

### 2. Backend (Node.js)

```bash
cd AGRIGROW2/backend
cp .env.example .env      # Fill in your MongoDB URI, JWT secret, API keys
npm install
npm run dev
# Backend at http://localhost:5000
```

### 3. AI Microservice (Python)

```bash
cd AGRIGROW2/ai
pip install -r requirements.txt
python app.py
# AI service at http://localhost:8000
```

---

## 🔑 Environment Variables

### Backend `.env`

| Variable | Description |
|----------|-------------|
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret for JWT signing |
| `OPENWEATHER_API_KEY` | [OpenWeatherMap](https://openweathermap.org/) key |
| `GEMINI_API_KEY` | [Google AI Studio](https://aistudio.google.com/) key |
| `AI_SERVICE_URL` | URL of Python AI service (default: `http://localhost:8000`) |

---

## 🤖 AI Model Training

1. Download the [PlantVillage dataset](https://www.kaggle.com/datasets/emmarex/plantdisease)
2. Extract to `ai/data/PlantVillage/`
3. Install TensorFlow: `pip install tensorflow`
4. Run: `python ai/train/train_model.py`
5. Model exported to `ai/models/plant_disease_model.tflite`

The model uses **MobileNetV2** with transfer learning:
- **Phase 1**: Train only the classification head (frozen base)
- **Phase 2**: Fine-tune top 30 layers of MobileNetV2
- **Output**: TFLite model for lightweight / offline inference
- **XAI**: Grad-CAM highlighting (can be enabled in training script)

---

## 📡 API Endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/auth/register` | ❌ | Register farmer |
| POST | `/api/auth/login` | ❌ | Login → JWT |
| GET | `/api/auth/me` | ✅ | Get profile |
| POST | `/api/scan/analyze` | ✅ | Disease detection |
| GET | `/api/scan/history` | ✅ | Scan history |
| POST | `/api/recommend` | ✅ | Farming plan |
| GET | `/api/schemes` | ❌ | List schemes |
| POST | `/api/schemes/check-eligibility` | ✅ | Eligibility check |
| GET | `/api/community/feed` | ❌ | Community posts |
| POST | `/api/community/post` | ✅ | Create post |
| POST | `/api/community/post/:id/like` | ✅ | Like post |
| POST | `/api/community/post/:id/comment` | ✅ | Comment |
| GET | `/api/weather/:lat/:lon` | ❌ | Weather forecast |
| POST | `/api/chat/message` | ✅ | AI chat |

---

## 🎨 Features

- ✅ **AI Crop Disease Scan** — Upload photo → disease name, severity, treatment, XAI explanation
- ✅ **Explainable Recommendations** — NPK plans with "why" reasoning per crop-soil
- ✅ **Government Schemes** — AI Eligibility Checker for PM-KISAN, PMFBY, KCC, SHC
- ✅ **Community Feed** — Posts, likes, comments, AI auto-tags, Insight block
- ✅ **AI Chatbot** — Voice input, Text-to-Speech, multilingual (EN/HI/BN)
- ✅ **Live Weather** — Geolocation-based forecast + farming suggestions
- ✅ **Farmer Profile** — Editable farm details, crop preferences, language
- ✅ **Offline Fallback** — All features work without backend (mock data mode)
- ✅ **Mobile-first** — Responsive sidebar + bottom nav for rural users

---

## 🚀 Deployment

| Service | Platform |
|---------|----------|
| Frontend | Vercel (`vercel deploy`) |
| Backend | Railway / Render (set env vars in dashboard) |
| AI Service | HuggingFace Spaces or Render |
| Database | MongoDB Atlas (free M0 tier) |

---

## 📚 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS v4 |
| Backend | Node.js 20, Express 5, JWT, Multer |
| Database | MongoDB, Mongoose ODM |
| AI Service | Python, Flask, TensorFlow/TFLite |
| AI Chat | Google Gemini 1.5 Flash (+ local fallback) |
| Weather | OpenWeatherMap API |

---

*Built for Bharat's Farmers 🇮🇳 — AgriGrow AI 2024*
