"""
AgriGrow AI — Python Flask AI Microservice
Provides: Crop Disease Detection, Recommendations, Chat
"""
import os
from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

# Register blueprints
from routes.predict import predict_bp
from routes.recommend import recommend_bp
from routes.chat import chat_bp

app.register_blueprint(predict_bp)
app.register_blueprint(recommend_bp)
app.register_blueprint(chat_bp)

@app.route('/health')
def health():
    return {'status': 'ok', 'service': 'AgriGrow AI Microservice'}

if __name__ == '__main__':
    port = int(os.getenv('AI_PORT', 8000))
    debug = os.getenv('FLASK_DEBUG', 'true').lower() == 'true'
    print(f"🤖 AgriGrow AI Service running on http://localhost:{port}")
    app.run(host='0.0.0.0', port=port, debug=debug)
