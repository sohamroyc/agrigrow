from flask import Blueprint, request, jsonify
import os, requests

chat_bp = Blueprint('chat', __name__)

LOCAL_KB = {
    'rice':   'For rice: Apply Urea at 40kg/acre in 3 splits. Maintain 2-5cm standing water during tillering. Harvest at 90-95% grain maturity (golden-yellow).',
    'wheat':  'For wheat: Apply DAP 50kg/acre + Urea 30kg/acre as basal dose. Irrigate at CRI, tillering, and grain filling stages. Harvest when moisture < 14%.',
    'maize':  'For maize: Split nitrogen into 3 doses. Critical water needs at tasseling stage. Watch for Fall Armyworm — check whorl for frass weekly.',
    'tomato': 'For tomatoes: Use drip irrigation. Apply NPK 19:19:19 weekly. Pinch suckers. Watch for Fusarium Wilt — use Trichoderma at transplanting.',
    'disease': 'For crop disease: Use the Scan feature for photo-based diagnosis. Mancozeb (fungicide) is a broad-spectrum choice. Always confirm with a KVK before spraying.',
    'scheme': 'Key government schemes: PM-KISAN (₹6000/year), PMFBY (crop insurance), Kisan Credit Card (low-interest loans). Check Schemes section for eligibility.',
    'soil':   'Loamy soil is ideal for most crops. Sandy soils need frequent irrigation and fertilizer. Clay soils need drainage management. Get a soil test for best results.',
    'weather': 'Monitor weather before spraying — wind > 15 km/h reduces efficacy. Avoid irrigation before harvest. Thunderstorms demand postponing field operations.',
}

def local_response(message):
    lower = message.lower()
    for keyword, response in LOCAL_KB.items():
        if keyword in lower:
            return response
    return "I can help with crop advice, fertilizer, disease, government schemes, and weather farming tips. Please ask a more specific farming question!"


@chat_bp.route('/chat', methods=['POST'])
def chat():
    data = request.get_json() or {}
    message = data.get('message', '')
    language = data.get('language', 'en')
    history = data.get('history', [])

    if not message:
        return jsonify({'error': 'message required'}), 400

    gemini_key = os.getenv('GEMINI_API_KEY', '')
    reply = None

    if gemini_key and gemini_key not in ('demo', ''):
        try:
            lang_prompt = {'hi': 'Hindi', 'bn': 'Bengali'}.get(language, 'English')
            payload = {
                "system_instruction": {
                    "parts": [{"text": f"You are AgriGrow AI, an expert agriculture assistant for Indian farmers. Respond ONLY to farming-related questions. Be concise and practical. Respond in {lang_prompt}."}]
                },
                "contents": [
                    *[{"role": h["role"], "parts": [{"text": h["text"]}]} for h in history],
                    {"role": "user", "parts": [{"text": message}]}
                ]
            }
            resp = requests.post(
                f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={gemini_key}",
                json=payload, timeout=15
            )
            candidates = resp.json().get('candidates', [])
            if candidates:
                reply = candidates[0]['content']['parts'][0]['text']
        except Exception as e:
            print(f"Gemini error: {e}")

    if not reply:
        reply = local_response(message)

    return jsonify({'reply': reply, 'language': language})
