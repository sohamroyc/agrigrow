from flask import Blueprint, request, jsonify
import os
from services.model_service import get_prediction

predict_bp = Blueprint('predict', __name__)

@predict_bp.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    if not data:
        return jsonify({'error': 'JSON body required'}), 400

    image_path = data.get('image_path')
    crop_type = data.get('crop_type', 'unknown')

    if not image_path:
        return jsonify({'error': 'image_path is required'}), 400

    # Accept absolute or relative paths
    if not os.path.isabs(image_path):
        image_path = os.path.join(os.getcwd(), image_path)

    if not os.path.exists(image_path):
        # Use mock if file not found (dev mode)
        print(f"⚠️  Image not found at {image_path}, using mock prediction")

    result = get_prediction(image_path, crop_type)
    return jsonify(result)
