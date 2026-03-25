const axios = require('axios');

const FARMING_ALERTS = {
  thunderstorm: 'Thunderstorm expected — avoid field operations. Secure equipment and ensure drainage.',
  rain: 'Rain forecast — postpone spraying. Good opportunity to transplant if soil is ready.',
  clear: 'Clear weather — ideal for pesticide/fertilizer application.',
  hot: 'Temperature above 38°C — stress conditions. Increase irrigation frequency. Avoid mid-day operations.',
  cold: 'Below 10°C — frost risk. Cover sensitive crops. Delay sowing.',
};

const getSuggestion = (weather) => {
  if (!weather) return 'Check weather before field operations.';
  const { temp, description } = weather;
  const desc = description?.toLowerCase() || '';
  if (desc.includes('thunder')) return FARMING_ALERTS.thunderstorm;
  if (desc.includes('rain')) return FARMING_ALERTS.rain;
  if (temp > 38) return FARMING_ALERTS.hot;
  if (temp < 10) return FARMING_ALERTS.cold;
  return FARMING_ALERTS.clear;
};

// GET /api/weather/:lat/:lon
const getWeather = async (req, res) => {
  try {
    const { lat, lon } = req.params;
    const apiKey = process.env.OPENWEATHER_API_KEY;

    if (!apiKey || apiKey === 'demo') {
      // Demo mock data
      return res.json({
        success: true,
        weather: {
          temp: 29,
          feelsLike: 32,
          humidity: 68,
          description: 'Partly cloudy',
          windSpeed: 12,
          rainChance: 40,
          city: 'Demo Location',
        },
        forecast: [
          { day: 'Tomorrow', temp: 28, description: 'Light rain', icon: '🌧️' },
          { day: 'Day 3', temp: 31, description: 'Sunny', icon: '☀️' },
          { day: 'Day 4', temp: 27, description: 'Thunderstorm', icon: '⛈️' },
          { day: 'Day 5', temp: 30, description: 'Partly cloudy', icon: '⛅' },
        ],
        farmingSuggestion: FARMING_ALERTS.rain,
        note: 'Demo data — add OPENWEATHER_API_KEY to .env for live data',
      });
    }

    const current = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );
    const forecast = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&cnt=4`
    );

    const w = current.data;
    const weatherData = {
      temp: Math.round(w.main.temp),
      feelsLike: Math.round(w.main.feels_like),
      humidity: w.main.humidity,
      description: w.weather[0].description,
      windSpeed: Math.round(w.wind.speed * 3.6),
      rainChance: w.rain?.['1h'] || 0,
      city: w.name,
    };

    const forecastData = forecast.data.list.map(f => ({
      day: new Date(f.dt * 1000).toLocaleDateString('en-IN', { weekday: 'short' }),
      temp: Math.round(f.main.temp),
      description: f.weather[0].description,
    }));

    res.json({
      success: true,
      weather: weatherData,
      forecast: forecastData,
      farmingSuggestion: getSuggestion(weatherData),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Could not fetch weather data' });
  }
};

module.exports = { getWeather };
