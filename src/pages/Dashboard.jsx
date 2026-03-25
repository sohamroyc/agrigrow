import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { weatherAPI } from '../services/api';
import {
  Cloud, Thermometer, Droplets, Wind, ArrowRight,
  Camera, Lightbulb, Users, MessageSquare, AlertTriangle,
  TrendingUp, Leaf, Clock
} from 'lucide-react';

const MARKET_PRICES = [
  { crop: 'Basmati Rice', msp: '₹3,200', change: '+2.4%', up: true },
  { crop: 'Wheat', msp: '₹2,275', change: '-0.8%', up: false },
  { crop: 'Maize', msp: '₹1,962', change: '+1.2%', up: true },
  { crop: 'Cotton', msp: '₹6,620', change: '+3.1%', up: true },
];

const QuickCard = ({ icon: Icon, label, sublabel, color, bgColor, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-4 p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all text-left w-full`}
  >
    <div className={`w-12 h-12 rounded-xl ${bgColor} flex items-center justify-center flex-shrink-0`}>
      <Icon className={`w-6 h-6 ${color}`} />
    </div>
    <div>
      <p className="font-bold text-gray-900">{label}</p>
      <p className="text-sm text-gray-500">{sublabel}</p>
    </div>
    <ArrowRight className="w-4 h-4 text-gray-400 ml-auto flex-shrink-0" />
  </button>
);

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(true);

  const fetchWeather = useCallback(async (lat, lon) => {
    try {
      const { data } = await weatherAPI.get(lat, lon);
      setWeather(data);
    } catch {
      setWeather(null);
    } finally {
      setWeatherLoading(false);
    }
  }, []);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude),
        () => fetchWeather(20.5937, 78.9629) // Default: India center
      );
    } else {
      fetchWeather(20.5937, 78.9629);
    }
  }, [fetchWeather]);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in-up">
      {/* Greeting */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          {greeting}, <span className="text-green-700">{user?.name?.split(' ')[0]}</span> 👋
        </h1>
        <p className="text-gray-500 mt-1">Here is your farm overview for today</p>
      </div>

      {/* Top Row: Weather + Farm Status */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Weather Card */}
        <div className="rounded-2xl overflow-hidden shadow-md" style={{ background: 'linear-gradient(135deg, #064e3b, #16a34a)' }}>
          <div className="p-6">
            {weatherLoading ? (
              <div className="animate-pulse space-y-3">
                <div className="h-6 bg-white/20 rounded w-1/2" />
                <div className="h-12 bg-white/20 rounded w-1/3" />
              </div>
            ) : weather ? (
              <>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-green-200 text-sm font-medium mb-1">{weather.weather?.city || 'Your Location'}</p>
                    <h2 className="text-5xl font-extrabold text-white">{weather.weather?.temp}°C</h2>
                    <p className="text-green-200 capitalize mt-1">{weather.weather?.description}</p>
                  </div>
                  <Cloud className="w-16 h-16 text-white/30" strokeWidth={1.5} />
                </div>
                <div className="flex gap-5 mt-5 text-sm text-green-100">
                  <span className="flex items-center gap-1.5"><Droplets className="w-4 h-4" /> {weather.weather?.humidity}%</span>
                  <span className="flex items-center gap-1.5"><Wind className="w-4 h-4" /> {weather.weather?.windSpeed} km/h</span>
                  <span className="flex items-center gap-1.5"><Thermometer className="w-4 h-4" /> Feels {weather.weather?.feelsLike}°C</span>
                </div>
                {weather.farmingSuggestion && (
                  <div className="mt-4 bg-white/10 rounded-xl px-4 py-3 text-sm text-white">
                    💡 {weather.farmingSuggestion}
                  </div>
                )}
              </>
            ) : (
              <p className="text-white">Could not load weather data</p>
            )}
          </div>

          {/* 4-day forecast */}
          {weather?.forecast && (
            <div className="grid grid-cols-4 border-t border-white/10">
              {weather.forecast.slice(0, 4).map((f, i) => (
                <div key={i} className="py-3 text-center text-white/80 text-xs border-r border-white/10 last:border-0">
                  <p className="font-semibold">{f.day}</p>
                  <p className="text-lg font-bold text-white">{f.temp}°</p>
                  <p className="capitalize leading-tight">{f.description?.slice(0, 8)}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Farm Health */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-5">
            <Leaf className="w-5 h-5 text-green-600" />
            <h3 className="font-bold text-gray-900">Farm Health Summary</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-4 p-3 bg-red-50 rounded-xl">
              <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-red-800">Apply Fertilizer to Rice</p>
                <p className="text-xs text-red-500">High Priority • Window ends in 2 days</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-3 bg-amber-50 rounded-xl">
              <Cloud className="w-5 h-5 text-amber-500 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-amber-800">Heavy rain expected tomorrow</p>
                <p className="text-xs text-amber-500">Alert • Postpone spraying operations</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-3 bg-green-50 rounded-xl">
              <Clock className="w-5 h-5 text-green-600 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-green-800">Wheat harvest in ~15 days</p>
                <p className="text-xs text-green-500">Plan drying yard and storage</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <QuickCard icon={Camera} label="Scan Crop" sublabel="Detect diseases" color="text-green-700" bgColor="bg-green-100" onClick={() => navigate('/scan')} />
          <QuickCard icon={Lightbulb} label="Get Plan" sublabel="Fertilizer & irrigation" color="text-amber-600" bgColor="bg-amber-100" onClick={() => navigate('/recommend')} />
          <QuickCard icon={Users} label="Community" sublabel="Ask other farmers" color="text-purple-600" bgColor="bg-purple-100" onClick={() => navigate('/community')} />
          <QuickCard icon={MessageSquare} label="Ask AI" sublabel="Voice-first assistant" color="text-blue-600" bgColor="bg-blue-100" onClick={() => navigate('/chat')} />
        </div>
      </div>

      {/* Market Prices */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-600" /> Market Prices (MSP)
          </h2>
          <span className="text-xs text-gray-400">Updated today</span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MARKET_PRICES.map((p, i) => (
            <div key={i} className="bg-stone-50 rounded-xl p-4 border border-gray-100">
              <p className="text-sm text-gray-500 mb-1">{p.crop}</p>
              <p className="text-2xl font-bold text-gray-900">{p.msp}</p>
              <p className={`text-sm font-semibold mt-1 ${p.up ? 'text-green-600' : 'text-red-500'}`}>
                {p.up ? '↑' : '↓'} {p.change}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
