import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Leaf, ArrowLeft } from 'lucide-react';

const SOIL_TYPES = ['Sandy', 'Clay', 'Loamy', 'Silt', 'Peat'];
const CROPS = ['Rice', 'Wheat', 'Maize', 'Tomato', 'Cotton', 'Sugarcane', 'Potato', 'Mustard'];
const LANGUAGES = [{ value: 'en', label: 'English' }, { value: 'hi', label: 'हिंदी' }, { value: 'bn', label: 'বাংলা' }];

export default function AuthPage() {
  const [tab, setTab] = useState('login');
  const [form, setForm] = useState({
    name: '', email: '', password: '', phone: '',
    state: '', district: '', soilType: 'Loamy',
    cropTypes: [], preferredLanguage: 'en',
  });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
  };

  const toggleCrop = (crop) => {
    setForm(p => ({
      ...p,
      cropTypes: p.cropTypes.includes(crop)
        ? p.cropTypes.filter(c => c !== crop)
        : [...p.cropTypes, crop],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (tab === 'login') {
        await login(form.email, form.password);
        toast.success('Welcome back!');
      } else {
        if (!form.name) return toast.error('Name is required');
        await register({
          ...form,
          location: { state: form.state, district: form.district },
        });
        toast.success('Account created! Welcome to AgriGrow AI 🌱');
      }
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition bg-white text-sm";

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-stone-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Back to home */}
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-green-700 font-medium mb-6 hover:underline text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to home
        </button>

        <div className="bg-white rounded-3xl shadow-xl p-8">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-green-700 flex items-center justify-center mb-3 shadow-md">
              <Leaf className="w-7 h-7 text-lime-300" />
            </div>
            <h1 className="text-2xl font-bold text-green-800">AgriGrow AI</h1>
            <p className="text-gray-400 text-sm mt-1">Smart Farming for Every Farmer</p>
          </div>

          {/* Tabs */}
          <div className="flex bg-stone-100 rounded-xl p-1 mb-6">
            {['login', 'register'].map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-2 rounded-lg font-semibold text-sm capitalize transition-all ${
                  tab === t ? 'bg-white shadow text-green-800' : 'text-gray-500'
                }`}
              >
                {t === 'login' ? 'Sign In' : 'Register'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {tab === 'register' && (
              <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name" className={inputClass} required />
            )}

            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email address" className={inputClass} required />

            <div className="relative">
              <input
                name="password" type={showPass ? 'text' : 'password'}
                value={form.password} onChange={handleChange}
                placeholder="Password (min 6 chars)" className={`${inputClass} pr-12`} required
              />
              <button type="button" onClick={() => setShowPass(p => !p)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {tab === 'register' && (
              <>
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone number" className={inputClass} />
                <div className="grid grid-cols-2 gap-3">
                  <input name="state" value={form.state} onChange={handleChange} placeholder="State" className={inputClass} />
                  <input name="district" value={form.district} onChange={handleChange} placeholder="District" className={inputClass} />
                </div>
                <select name="soilType" value={form.soilType} onChange={handleChange} className={inputClass}>
                  {SOIL_TYPES.map(s => <option key={s}>{s}</option>)}
                </select>
                <select name="preferredLanguage" value={form.preferredLanguage} onChange={handleChange} className={inputClass}>
                  {LANGUAGES.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
                </select>
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Crops you grow (select all that apply)</p>
                  <div className="flex flex-wrap gap-2">
                    {CROPS.map(c => (
                      <button
                        key={c} type="button" onClick={() => toggleCrop(c)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                          form.cropTypes.includes(c)
                            ? 'bg-green-700 border-green-700 text-white'
                            : 'border-gray-200 text-gray-600 hover:border-green-400'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <button
              type="submit" disabled={loading}
              className="w-full py-3.5 rounded-xl bg-green-700 hover:bg-green-800 text-white font-bold text-base transition-colors disabled:opacity-60 shadow-md shadow-green-200 mt-2"
            >
              {loading ? 'Please wait...' : tab === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-gray-400 text-xs mt-6">
            {tab === 'login' ? "Don't have an account?" : 'Already have an account?'}
            <button onClick={() => setTab(tab === 'login' ? 'register' : 'login')} className="text-green-700 font-semibold ml-1">
              {tab === 'login' ? 'Register' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
