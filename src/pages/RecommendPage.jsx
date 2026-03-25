import React, { useState } from 'react';
import { recommendAPI } from '../services/api';
import toast from 'react-hot-toast';
import { Lightbulb, Droplets, Leaf, Clock, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

const CROPS = ['Rice', 'Wheat', 'Maize', 'Tomato', 'Cotton', 'Potato', 'Mustard'];
const SOILS = ['Loamy', 'Sandy', 'Clay', 'Silt', 'Peat'];

const InfoCard = ({ icon: Icon, title, value, color, note }) => (
  <div className={`bg-white rounded-2xl p-5 border border-gray-100 shadow-sm`}>
    <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-3`}>
      <Icon className="w-5 h-5" />
    </div>
    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-1">{title}</p>
    <p className="font-bold text-gray-900 text-base leading-relaxed">{value}</p>
    {note && <p className="text-xs text-gray-400 mt-2">{note}</p>}
  </div>
);

export default function RecommendPage() {
  const [form, setForm] = useState({ cropType: 'Rice', soilType: 'Loamy' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showExplain, setShowExplain] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await recommendAPI.get(form);
      setResult(data.recommendation);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not generate recommendation');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 bg-white text-sm font-medium";

  return (
    <div className="max-w-4xl mx-auto animate-fade-in-up space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
            <Lightbulb className="w-5 h-5 text-amber-600" />
          </div>
          Personalized Farming Plan
        </h1>
        <p className="text-gray-500 mt-2">Get AI-generated fertilizer, irrigation, and harvest recommendations for your farm</p>
      </div>

      {/* Input Form */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Crop Type *</label>
              <select value={form.cropType} onChange={e => setForm(p => ({...p, cropType: e.target.value}))} className={inputClass}>
                {CROPS.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Soil Type *</label>
              <select value={form.soilType} onChange={e => setForm(p => ({...p, soilType: e.target.value}))} className={inputClass}>
                {SOILS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <button type="submit" disabled={loading}
            className="w-full py-4 bg-green-700 hover:bg-green-800 text-white font-bold rounded-2xl transition-colors disabled:opacity-60 shadow-md shadow-green-200 text-lg">
            {loading ? 'Generating Plan...' : '✨ Generate My Farming Plan'}
          </button>
        </form>
      </div>

      {/* Results */}
      {result && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex items-center gap-3 p-4 bg-green-50 rounded-xl border border-green-100">
            <Leaf className="w-5 h-5 text-green-600 flex-shrink-0" />
            <p className="text-green-800 font-semibold text-sm">
              Plan generated for <strong>{result.cropType}</strong> on <strong>{result.soilType}</strong> soil
            </p>
          </div>

          {/* Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <InfoCard
              icon={Leaf}
              title="Nitrogen (N)"
              value={`${result.fertilizer?.nitrogen_kg_per_acre || 40} kg/acre`}
              color="bg-green-100 text-green-700"
              note={result.fertilizer?.schedule}
            />
            <InfoCard
              icon={Leaf}
              title="Phosphorus (P)"
              value={`${result.fertilizer?.phosphorus_kg_per_acre || 20} kg/acre`}
              color="bg-lime-100 text-lime-700"
            />
            <InfoCard
              icon={Leaf}
              title="Potassium (K)"
              value={`${result.fertilizer?.potassium_kg_per_acre || 20} kg/acre`}
              color="bg-teal-100 text-teal-700"
            />
            <InfoCard
              icon={Droplets}
              title="Irrigation Frequency"
              value={`Every ${result.irrigation?.frequency_days || 3} days`}
              color="bg-blue-100 text-blue-700"
              note={result.irrigation?.method}
            />
            <InfoCard
              icon={Clock}
              title="Expected Harvest"
              value={`~${result.expected_harvest_days || 120} days`}
              color="bg-amber-100 text-amber-700"
              note="From date of sowing"
            />
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-3">
                <Droplets className="w-5 h-5" />
              </div>
              <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-1">Critical Stages</p>
              <ul className="space-y-1">
                {result.irrigation?.critical_stages?.map((s, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-start gap-1.5">
                    <span className="text-green-500 mt-0.5">•</span> {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Explainability */}
          {result.explanation?.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <button
                onClick={() => setShowExplain(p => !p)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center">
                    <HelpCircle className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="font-bold text-gray-900">Why these recommendations?</span>
                </div>
                {showExplain ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
              </button>
              {showExplain && (
                <div className="px-5 pb-5 space-y-3 animate-fade-in">
                  {result.explanation.map((r, i) => (
                    <div key={i} className="flex gap-3 p-3 bg-blue-50 rounded-xl">
                      <span className="text-blue-600 font-bold text-sm flex-shrink-0">{i + 1}.</span>
                      <p className="text-sm text-blue-800">{r}</p>
                    </div>
                  ))}
                  <p className="text-xs text-gray-400 italic mt-2">
                    Recommendations are based on crop-soil-weather classification. For precision farming, conduct a soil test.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
