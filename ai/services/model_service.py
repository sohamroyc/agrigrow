"""
Mock inference engine that works without TensorFlow installed.
Replace mock_predict() with real model when model file is available.
"""
import os
import random

# If TensorFlow is available, use the real model
try:
    import numpy as np
    from PIL import Image
    TF_AVAILABLE = False
    try:
        import tensorflow as tf
        MODEL_PATH = os.path.join(os.path.dirname(__file__), '../models/plant_disease_model.tflite')
        if os.path.exists(MODEL_PATH):
            interpreter = tf.lite.Interpreter(model_path=MODEL_PATH)
            interpreter.allocate_tensors()
            TF_AVAILABLE = True
            print("✅ TFLite model loaded successfully")
    except ImportError:
        pass
except ImportError:
    np = None
    Image = None

DISEASE_CLASSES = [
    {'name': 'Healthy', 'severity': 'None', 'is_healthy': True},
    {'name': 'Rice Blast', 'severity': 'High', 'is_healthy': False},
    {'name': 'Bacterial Leaf Blight', 'severity': 'Medium', 'is_healthy': False},
    {'name': 'Brown Spot', 'severity': 'Low', 'is_healthy': False},
    {'name': 'Leaf Smut', 'severity': 'Medium', 'is_healthy': False},
    {'name': 'Tomato Early Blight', 'severity': 'Medium', 'is_healthy': False},
    {'name': 'Tomato Late Blight', 'severity': 'High', 'is_healthy': False},
    {'name': 'Powdery Mildew', 'severity': 'Low', 'is_healthy': False},
    {'name': 'Fusarium Wilt', 'severity': 'Critical', 'is_healthy': False},
    {'name': 'Wheat Rust', 'severity': 'High', 'is_healthy': False},
]

TREATMENTS = {
    'Rice Blast': [
        'Apply Tricyclazole 75% WP at 120g/acre immediately.',
        'Drain field to reduce leaf wetness duration.',
        'Avoid excess Nitrogen — use split applications.',
        'Remove infected debris after harvest.',
    ],
    'Bacterial Leaf Blight': [
        'Apply copper-based bactericide (Blitox 50) at 500g/acre.',
        'Drain fields in early morning to reduce humidity.',
        'Avoid high Nitrogen fertilizer during infection.',
    ],
    'Brown Spot': [
        'Apply Mancozeb 75 WP at 250g/100L water.',
        'Ensure adequate balanced nutrient supply.',
        'Use certified disease-free seeds next cycle.',
    ],
    'Tomato Early Blight': [
        'Spray Chlorothalonil at 2g/liter every 7-10 days.',
        'Remove lower infected leaves promptly.',
        'Mulch around plants to prevent soil splash.',
    ],
    'Tomato Late Blight': [
        'Apply Metalaxyl + Mancozeb at 2.5g/liter.',
        'Destroy infected plants — do not compost.',
        'Avoid overhead irrigation.',
    ],
    'Wheat Rust': [
        'Apply Propiconazole 25 EC at 200ml/acre.',
        'Early identification is critical — spray at first signs.',
        'Use rust-resistant varieties next season.',
    ],
    'Fusarium Wilt': [
        'No chemical cure once established. Remove infected plants.',
        'Solarize soil before next planting.',
        'Use Trichoderma-based biocontrol at planting.',
    ],
    'Powdery Mildew': [
        'Apply Sulphur dust at 20kg/acre or Wettable Sulphur.',
        'Improve air circulation through canopy management.',
        'Neem oil spray (3ml/L) as organic option.',
    ],
    'Healthy': ['Continue current management practices.', 'Maintain regular monitoring every 7 days.'],
}

EXPLANATIONS = {
    'Rice Blast': 'The model detected characteristic diamond-shaped lesions with brown margins and gray centers on leaf tissue. These patterns are highly indicative of Magnaporthe oryzae infection, the causative agent of Rice Blast.',
    'Bacterial Leaf Blight': 'Yellow to white lesions starting from leaf edges, with a water-soaked appearance, are consistent with Xanthomonas oryzae pv. oryzae infection (BLB).',
    'Tomato Late Blight': 'Dark brown lesions with white mold at margins on leaves detected. This matches Phytophthora infestans infection signature under high humidity conditions.',
    'Wheat Rust': 'Orange-red pustules (uredia) scattered across leaf surface. Rapid pustule density and arrangement pattern suggests Puccinia triticina (Leaf Rust).',
    'Healthy': 'The plant shows uniform green coloration with no lesions, spots, or discoloration. All structural features appear within healthy parameters.',
}


def preprocess_image(image_path, input_size=(224, 224)):
    """Preprocess image for MobileNetV2 inference."""
    if Image is None:
        return None
    img = Image.open(image_path).convert('RGB').resize(input_size)
    arr = np.array(img, dtype=np.float32) / 127.5 - 1.0
    return np.expand_dims(arr, axis=0)


def predict_with_model(image_path):
    """Run TFLite model if available."""
    if not TF_AVAILABLE:
        return None
    try:
        inp = preprocess_image(image_path)
        input_details = interpreter.get_input_details()
        output_details = interpreter.get_output_details()
        interpreter.set_tensor(input_details[0]['index'], inp)
        interpreter.invoke()
        output = interpreter.get_tensor(output_details[0]['index'])[0]
        class_idx = int(np.argmax(output))
        confidence = float(output[class_idx]) * 100
        return class_idx, confidence
    except Exception as e:
        print(f"Model inference error: {e}")
        return None


def mock_predict(image_path=None, crop_type='unknown'):
    """
    Mock prediction used when no model is available.
    Returns realistic demo output for development/testing.
    """
    # Weight toward diseases for demo realism
    disease_weights = [0.20, 0.25, 0.10, 0.10, 0.05, 0.10, 0.08, 0.06, 0.04, 0.02]
    chosen = random.choices(DISEASE_CLASSES, weights=disease_weights, k=1)[0]
    confidence = round(random.uniform(76, 97), 1)
    return chosen, confidence


def get_prediction(image_path, crop_type='unknown'):
    """Main prediction function — uses model if available, else mock."""
    model_result = predict_with_model(image_path)

    if model_result:
        class_idx, confidence = model_result
        class_idx = min(class_idx, len(DISEASE_CLASSES) - 1)
        disease_info = DISEASE_CLASSES[class_idx]
    else:
        disease_info, confidence = mock_predict(image_path, crop_type)

    name = disease_info['name']
    return {
        'disease_name': name,
        'severity': disease_info['severity'],
        'confidence': confidence,
        'is_healthy': disease_info['is_healthy'],
        'treatments': TREATMENTS.get(name, ['Consult local Krishi Vigyan Kendra (KVK) for advice.']),
        'explanation': EXPLANATIONS.get(name, f'Features detected in the image match known patterns of {name}.'),
        'model_used': 'TFLite MobileNetV2' if model_result else 'Demo (no model loaded)',
    }
