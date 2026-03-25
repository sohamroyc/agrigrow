import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';
import { User, MapPin, Wheat, Edit3, Save, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SOIL_TYPES = ['Sandy', 'Clay', 'Loamy', 'Silt', 'Peat'];
const CROPS = ['Rice', 'Wheat', 'Maize', 'Tomato', 'Cotton', 'Sugarcane', 'Potato', 'Mustard'];
const LANGUAGES = [{ value: 'en', label: 'English' }, { value: 'hi', label: 'हिंदी' }, { value: 'bn', label: 'বাংলা' }];

export default function ProfilePage() {
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    state: user?.location?.state || '',
    district: user?.location?.district || '',
    soilType: user?.soilType || 'Loamy',
    cropTypes: user?.cropTypes || [],
    preferredLanguage: user?.preferredLanguage || 'en',
    farmSizeAcres: user?.farmSizeAcres || 0,
  });
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    try {
      const { data } = await authAPI.updateProfile({
        ...form,
        location: { state: form.state, district: form.district },
      });
      setUser(data.user);
      toast.success('Profile updated!');
      setEditing(false);
    } catch {
      toast.error('Could not save profile');
    } finally {
      setSaving(false);
    }
  };

  const toggleCrop = (crop) => {
    setForm(p => ({
      ...p,
      cropTypes: p.cropTypes.includes(crop)
        ? p.cropTypes.filter(c => c !== crop)
        : [...p.cropTypes, crop],
    }));
  };

  const inputClass = "w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 bg-white text-sm disabled:bg-gray-50 disabled:text-gray-400";

  return (
    <div className="max-w-2xl mx-auto animate-fade-in-up space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        <button
          onClick={() => editing ? save() : setEditing(true)}
          disabled={saving}
          className="flex items-center gap-2 btn bg-green-700 hover:bg-green-800 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors disabled:opacity-60"
        >
          {editing ? <><Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save'}</> : <><Edit3 className="w-4 h-4" /> Edit</>}
        </button>
      </div>

      {/* Avatar Section */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-5">
        <div className="w-20 h-20 rounded-2xl bg-green-100 flex items-center justify-center text-4xl font-extrabold text-green-700 flex-shrink-0">
          {user?.name?.charAt(0)?.toUpperCase()}
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
          <p className="text-gray-500 text-sm">{user?.email}</p>
          <p className="text-xs text-gray-400 mt-1">Member since {new Date(user?.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {user?.cropTypes?.map(c => (
              <span key={c} className="text-xs font-semibold px-2.5 py-1 bg-green-50 text-green-700 rounded-full border border-green-100">{c}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Form Fields */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-5">
        <h3 className="font-bold text-gray-900 flex items-center gap-2"><User className="w-4 h-4 text-green-600" /> Personal Info</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Full Name</label>
            <input disabled={!editing} value={form.name} onChange={e => setForm(p => ({...p, name: e.target.value}))} className={inputClass} />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Phone</label>
            <input disabled={!editing} value={form.phone} onChange={e => setForm(p => ({...p, phone: e.target.value}))} className={inputClass} />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 flex items-center gap-1"><MapPin className="w-3 h-3" /> Location</label>
          <div className="grid sm:grid-cols-2 gap-4">
            <input disabled={!editing} value={form.state} onChange={e => setForm(p => ({...p, state: e.target.value}))} placeholder="State" className={inputClass} />
            <input disabled={!editing} value={form.district} onChange={e => setForm(p => ({...p, district: e.target.value}))} placeholder="District" className={inputClass} />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Preferred Language</label>
          <select disabled={!editing} value={form.preferredLanguage} onChange={e => setForm(p => ({...p, preferredLanguage: e.target.value}))} className={inputClass}>
            {LANGUAGES.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-5">
        <h3 className="font-bold text-gray-900 flex items-center gap-2"><Wheat className="w-4 h-4 text-amber-600" /> Farm Details</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Soil Type</label>
            <select disabled={!editing} value={form.soilType} onChange={e => setForm(p => ({...p, soilType: e.target.value}))} className={inputClass}>
              {SOIL_TYPES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Farm Size (Acres)</label>
            <input type="number" disabled={!editing} value={form.farmSizeAcres} onChange={e => setForm(p => ({...p, farmSizeAcres: parseFloat(e.target.value)}))} className={inputClass} />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Crops You Grow</label>
          <div className="flex flex-wrap gap-2">
            {CROPS.map(c => (
              <button
                key={c}
                type="button"
                disabled={!editing}
                onClick={() => toggleCrop(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all disabled:opacity-60 disabled:cursor-default ${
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
      </div>

      <button
        onClick={() => { logout(); navigate('/'); }}
        className="w-full py-3.5 rounded-2xl border-2 border-red-200 text-red-600 font-semibold hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
      >
        <LogOut className="w-4 h-4" /> Sign Out
      </button>
    </div>
  );
}
