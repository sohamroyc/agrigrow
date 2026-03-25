import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { scanAPI } from '../services/api';
import toast from 'react-hot-toast';
import {
  Camera, Upload, CheckCircle, AlertCircle, Activity,
  ShieldAlert, Droplets, ArrowRight, History, X
} from 'lucide-react';

const SEVERITY_COLORS = {
  None: 'bg-green-100 text-green-700',
  Low: 'bg-yellow-100 text-yellow-700',
  Medium: 'bg-orange-100 text-orange-700',
  High: 'bg-red-100 text-red-700',
  Critical: 'bg-red-900/20 text-red-900',
};

const CROP_OPTIONS = ['Rice', 'Wheat', 'Maize', 'Tomato', 'Cotton', 'Potato', 'Mustard'];

export default function ScanPage() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [cropType, setCropType] = useState('Rice');

  const onDrop = useCallback((accepted) => {
    const f = accepted[0];
    if (!f) return;
    setFile(f);
    setResult(null);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(f);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
  });

  const analyze = async () => {
    if (!file) return toast.error('Please select an image first');
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('image', file);
      fd.append('cropType', cropType);
      const { data } = await scanAPI.analyze(fd);
      setResult(data.result);
      if (data.note) toast(data.note, { icon: 'ℹ️' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => { setFile(null); setPreview(null); setResult(null); };

  return (
    <div className="max-w-5xl mx-auto animate-fade-in-up">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
            <Camera className="w-5 h-5 text-green-700" />
          </div>
          Crop Disease Scan
        </h1>
        <p className="text-gray-500 mt-2">Upload a photo of the affected plant to get an AI-powered diagnosis</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left: Upload */}
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Crop Type</label>
            <div className="flex flex-wrap gap-2">
              {CROP_OPTIONS.map(c => (
                <button key={c} onClick={() => setCropType(c)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                    cropType === c ? 'bg-green-700 border-green-700 text-white shadow-sm' : 'border-gray-200 text-gray-600 hover:border-green-400'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Dropzone */}
          <div
            {...getRootProps()}
            className={`relative overflow-hidden rounded-2xl border-2 border-dashed cursor-pointer transition-all
              ${isDragActive ? 'border-green-500 bg-green-50 scale-[1.01]' : 'border-gray-200 hover:border-green-400 hover:bg-green-50/50'}
              ${preview ? 'border-transparent' : ''}
            `}
            style={{ minHeight: '320px' }}
          >
            <input {...getInputProps()} />
            {preview ? (
              <div className="relative">
                <img src={preview} alt="Preview" className="w-full h-80 object-cover" />
                {loading && (
                  <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white">
                    <Activity className="w-10 h-10 animate-pulse mb-3" />
                    <p className="font-bold text-lg">Analyzing...</p>
                    <p className="text-sm text-white/70 mt-1">This may take up to 30 seconds</p>
                  </div>
                )}
                {!loading && (
                  <button onClick={(e) => { e.stopPropagation(); reset(); }}
                    className="absolute top-3 right-3 bg-black/50 text-white rounded-full p-1.5 hover:bg-black/70">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 px-6">
                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-4 ${isDragActive ? 'bg-green-200' : 'bg-gray-100'}`}>
                  <Upload className={`w-10 h-10 ${isDragActive ? 'text-green-600' : 'text-gray-400'}`} />
                </div>
                <p className="font-bold text-gray-700 text-lg mb-1">
                  {isDragActive ? 'Drop your image here' : 'Drag & drop or tap to upload'}
                </p>
                <p className="text-gray-400 text-sm">JPG, PNG, WebP — max 10MB</p>
              </div>
            )}
          </div>

          <button
            onClick={analyze}
            disabled={!file || loading}
            className="w-full py-4 rounded-2xl bg-green-700 hover:bg-green-800 text-white font-bold text-lg flex items-center justify-center gap-3 transition-colors disabled:opacity-50 shadow-md shadow-green-200"
          >
            {loading ? (
              <><Activity className="w-5 h-5 animate-spin" /> Analyzing Crop...</>
            ) : (
              <><Camera className="w-5 h-5" /> Scan for Disease</>
            )}
          </button>

          <p className="text-xs text-gray-400 text-center">
            Supports 15+ crop diseases with AI explainability
          </p>
        </div>

        {/* Right: Results */}
        <div>
          {result ? (
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden animate-fade-in">
              {/* Header */}
              <div className={`p-5 ${result.isHealthy ? 'bg-green-50' : 'bg-red-50'}`}>
                <div className="flex items-center gap-3 mb-2">
                  {result.isHealthy
                    ? <CheckCircle className="w-7 h-7 text-green-600" />
                    : <AlertCircle className="w-7 h-7 text-red-600" />
                  }
                  <span className={`font-semibold text-sm ${result.isHealthy ? 'text-green-700' : 'text-red-700'}`}>
                    {result.isHealthy ? 'Plant is Healthy!' : 'Disease Detected'}
                  </span>
                </div>
                <h2 className={`text-3xl font-extrabold ${result.isHealthy ? 'text-green-800' : 'text-red-900'}`}>
                  {result.diseaseName}
                </h2>
                <div className="flex items-center gap-3 mt-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${SEVERITY_COLORS[result.severity]}`}>
                    {result.severity} Severity
                  </span>
                  {result.confidence && (
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700">
                      {result.confidence.toFixed(1)}% Confidence
                    </span>
                  )}
                </div>
              </div>

              <div className="p-5 space-y-5">
                {/* XAI Explanation */}
                <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                  <h4 className="text-sm font-bold text-blue-800 mb-2 flex items-center gap-2">
                    <Activity className="w-4 h-4" /> Why this diagnosis?
                  </h4>
                  <p className="text-sm text-blue-700 leading-relaxed">{result.explanation}</p>
                </div>

                {/* Treatments */}
                {!result.isHealthy && result.treatments?.length > 0 && (
                  <div>
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <ShieldAlert className="w-4 h-4 text-amber-600" /> Recommended Treatments
                    </h4>
                    <div className="space-y-2">
                      {result.treatments.map((t, i) => (
                        <div key={i} className="flex gap-3 p-3 bg-amber-50 rounded-xl border border-amber-100">
                          <span className="text-amber-600 font-bold text-sm flex-shrink-0">{i + 1}.</span>
                          <p className="text-sm text-amber-900">{t}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <button className="w-full py-3 rounded-xl bg-green-700 hover:bg-green-800 text-white font-bold flex items-center justify-center gap-2 transition-colors">
                  <Droplets className="w-4 h-4" /> Find Nearest Dealer
                </button>

                <button onClick={reset} className="w-full py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors">
                  Scan Another Crop
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl h-full min-h-64 border border-dashed border-gray-200 flex flex-col items-center justify-center text-center p-8">
              <History className="w-12 h-12 text-gray-300 mb-4" />
              <p className="font-semibold text-gray-500 text-lg">AI Diagnosis Result</p>
              <p className="text-gray-400 text-sm mt-2">Upload a crop photo and click "Scan for Disease" to see the AI-powered diagnosis here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
