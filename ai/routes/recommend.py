from flask import Blueprint, request, jsonify

recommend_bp = Blueprint('recommend', __name__)

RECO_DB = {
    'rice': {
        'loamy':  { 'n': 40, 'p': 20, 'k': 20, 'irrigation_days': 3, 'harvest_days': 120 },
        'clay':   { 'n': 30, 'p': 25, 'k': 15, 'irrigation_days': 5, 'harvest_days': 130 },
        'sandy':  { 'n': 50, 'p': 15, 'k': 25, 'irrigation_days': 2, 'harvest_days': 115 },
        'default':{ 'n': 40, 'p': 20, 'k': 20, 'irrigation_days': 3, 'harvest_days': 120 },
    },
    'wheat': {
        'loamy':  { 'n': 60, 'p': 30, 'k': 20, 'irrigation_days': 10, 'harvest_days': 110 },
        'clay':   { 'n': 50, 'p': 35, 'k': 15, 'irrigation_days': 12, 'harvest_days': 115 },
        'default':{ 'n': 60, 'p': 30, 'k': 20, 'irrigation_days': 10, 'harvest_days': 110 },
    },
    'maize': {
        'sandy':  { 'n': 60, 'p': 40, 'k': 20, 'irrigation_days': 2, 'harvest_days': 95 },
        'loamy':  { 'n': 50, 'p': 30, 'k': 20, 'irrigation_days': 4, 'harvest_days': 100 },
        'default':{ 'n': 50, 'p': 30, 'k': 20, 'irrigation_days': 4, 'harvest_days': 100 },
    },
    'tomato': {
        'loamy':  { 'n': 50, 'p': 40, 'k': 50, 'irrigation_days': 2, 'harvest_days': 75 },
        'default':{ 'n': 50, 'p': 40, 'k': 50, 'irrigation_days': 2, 'harvest_days': 75 },
    },
}

def explain(crop, soil, weather_temp=None, weather_humidity=None):
    reasons = []
    if soil == 'sandy':
        reasons.append(f'Sandy soil drains rapidly so higher N={RECO_DB.get(crop,{}).get("sandy",{}).get("n","—")}kg/acre and more frequent irrigation is recommended to prevent leaching.')
    elif soil == 'clay':
        reasons.append('Clay soil has high water retention — reduced irrigation frequency and slightly higher P application promotes root penetration.')
    elif soil == 'loamy':
        reasons.append('Loamy soil offers ideal balance of drainage and nutrient retention — balanced NPK with standard irrigation schedule is suitable.')
    if weather_temp and weather_temp > 35:
        reasons.append(f'Heatwave conditions ({weather_temp}°C) — increase irrigation frequency and delay chemical applications to avoid phytotoxicity.')
    if weather_humidity and weather_humidity > 80:
        reasons.append(f'High humidity ({weather_humidity}%) — higher disease risk. Monitor closely and consider preventive fungicide sprays.')
    if not reasons:
        reasons.append('Standard agronomy recommendations applied based on crop-soil classification.')
    return reasons

@recommend_bp.route('/recommend', methods=['POST'])
def recommend():
    data = request.get_json() or {}
    crop = data.get('crop_type', 'rice').lower()
    soil = data.get('soil_type', 'loamy').lower()
    weather_temp = data.get('weather_temp')
    weather_humidity = data.get('weather_humidity')

    crop_data = RECO_DB.get(crop, RECO_DB['rice'])
    params = crop_data.get(soil) or crop_data.get('default', {})

    irrigation_days = params.get('irrigation_days', 3)
    harvest_days = params.get('harvest_days', 120)

    result = {
        'crop_type': crop,
        'soil_type': soil,
        'fertilizer': {
            'nitrogen_kg_per_acre': params.get('n', 40),
            'phosphorus_kg_per_acre': params.get('p', 20),
            'potassium_kg_per_acre': params.get('k', 20),
            'schedule': f'Apply 1/3 as basal dose and 2/3 as split top-dressing at 4-week intervals.',
        },
        'irrigation': {
            'frequency_days': irrigation_days,
            'method': 'Flood irrigation' if crop == 'rice' else 'Drip or furrow irrigation recommended',
            'critical_stages': ['After transplant / germination', 'Active tillering / vegetative growth', 'Reproductive stage'],
        },
        'expected_harvest_days': harvest_days,
        'explanation': explain(crop, soil, weather_temp, weather_humidity),
    }
    return jsonify(result)
