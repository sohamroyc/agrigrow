import React, { useState, useEffect } from 'react';
import { schemesAPI } from '../services/api';
import { Landmark, Search, ChevronDown, ChevronUp, ExternalLink, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const CATEGORY_COLORS = {
  'Insurance': 'bg-blue-100 text-blue-700',
  'Income Support': 'bg-green-100 text-green-700',
  'Credit': 'bg-purple-100 text-purple-700',
  'Subsidy': 'bg-amber-100 text-amber-700',
  'Training': 'bg-teal-100 text-teal-700',
};

const EligibilityChecker = ({ schemes }) => {
  const [form, setForm] = useState({
    isLandHolder: true,
    isGovEmployee: false,
    hasBankAccount: true,
    incomeCategory: 'low',
    cropType: 'rice',
  });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const check = async () => {
    setLoading(true);
    try {
      const { data } = await schemesAPI.checkEligibility(form);
      setResults(data.results);
      toast.success('Eligibility check complete!');
    } catch {
      toast.error('Could not check eligibility');
    } finally {
      setLoading(false);
    }
  };

  const sel = "w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 bg-white text-sm";

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
      <h3 className="text-xl font-bold text-gray-900 mb-1 flex items-center gap-2">
        <CheckCircle className="w-5 h-5 text-green-600" /> AI Eligibility Checker
      </h3>
      <p className="text-sm text-gray-500 mb-5">Answer a few quick questions to see which schemes you qualify for</p>

      <div className="grid sm:grid-cols-2 gap-4 mb-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Do you own farmland?</label>
          <select value={form.isLandHolder} onChange={e => setForm(p=>({...p, isLandHolder: e.target.value === 'true'}))} className={sel}>
            <option value="true">Yes, I own land</option>
            <option value="false">No / Tenant Farmer</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Are you a government employee?</label>
          <select value={form.isGovEmployee} onChange={e => setForm(p=>({...p, isGovEmployee: e.target.value === 'true'}))} className={sel}>
            <option value="false">No</option>
            <option value="true">Yes</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Annual family income</label>
          <select value={form.incomeCategory} onChange={e => setForm(p=>({...p, incomeCategory: e.target.value}))} className={sel}>
            <option value="low">Below ₹6 lakh/year</option>
            <option value="medium">₹6–12 lakh/year</option>
            <option value="high">Above ₹12 lakh/year</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Do you have a bank account?</label>
          <select value={form.hasBankAccount} onChange={e => setForm(p=>({...p, hasBankAccount: e.target.value === 'true'}))} className={sel}>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        </div>
      </div>

      <button onClick={check} disabled={loading}
        className="w-full py-3.5 bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl transition-colors disabled:opacity-60">
        {loading ? 'Checking...' : 'Check My Eligibility'}
      </button>

      {results && (
        <div className="mt-5 space-y-3 animate-fade-in">
          {results.map((r, i) => (
            <div key={i} className={`flex items-start gap-3 p-4 rounded-xl border ${r.eligible ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
              {r.eligible
                ? <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                : <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              }
              <div>
                <p className={`font-bold text-sm ${r.eligible ? 'text-green-800' : 'text-red-800'}`}>
                  {r.name} — {r.eligible ? 'You are ELIGIBLE ✓' : 'Not Eligible'}
                </p>
                {r.reasons?.length > 0 && (
                  <ul className="mt-1 space-y-0.5">
                    {r.reasons.map((reason, j) => (
                      <li key={j} className="text-xs text-gray-600 flex items-start gap-1">
                        <AlertCircle className="w-3 h-3 flex-shrink-0 mt-0.5 text-gray-400" /> {reason}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const SchemeCard = ({ scheme }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="font-bold text-gray-900 text-lg leading-tight">{scheme.name}</h3>
            {scheme.shortName && (
              <span className="text-xs font-bold text-gray-400">{scheme.shortName}</span>
            )}
          </div>
          <span className={`px-2.5 py-1 rounded-lg text-xs font-bold flex-shrink-0 ${CATEGORY_COLORS[scheme.category] || 'bg-gray-100 text-gray-600'}`}>
            {scheme.category}
          </span>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed mb-4">{scheme.description}</p>

        {scheme.benefits?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {scheme.benefits.map((b, i) => (
              <span key={i} className="px-2.5 py-1 bg-green-50 text-green-700 rounded-lg text-xs font-medium">✓ {b}</span>
            ))}
          </div>
        )}

        <button onClick={() => setOpen(p => !p)}
          className="flex items-center gap-2 text-green-700 font-semibold text-sm hover:underline">
          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          {open ? 'Hide details' : 'View documents & how to apply'}
        </button>

        {open && (
          <div className="mt-4 space-y-4 animate-fade-in">
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase mb-2">Documents Required</p>
              <ul className="space-y-1.5">
                {scheme.documents?.map((d, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="w-4 h-4 rounded bg-green-200 text-green-700 flex items-center justify-center text-xs font-bold">{i+1}</span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase mb-2">Eligibility Criteria</p>
              <ul className="space-y-1">
                {scheme.eligibility?.map((e, i) => (
                  <li key={i} className="text-sm text-gray-600 flex gap-2">
                    <span className="text-green-500 mt-0.5">•</span> {e}
                  </li>
                ))}
              </ul>
            </div>
            {scheme.applyUrl && (
              <a href={scheme.applyUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-green-700 hover:bg-green-800 text-white font-bold w-full transition-colors">
                Apply Now <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default function SchemesPage() {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    schemesAPI.getAll().then(({ data }) => setSchemes(data.schemes)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const filtered = schemes.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto animate-fade-in-up space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
            <Landmark className="w-5 h-5 text-blue-700" />
          </div>
          Government Schemes
        </h1>
        <p className="text-gray-500 mt-2">Discover financial support, insurance, and subsidies available for Indian farmers</p>
      </div>

      <div className="relative">
        <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search schemes..."
          className="w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 bg-white text-sm shadow-sm" />
      </div>

      <EligibilityChecker schemes={schemes} />

      {loading ? (
        <div className="grid md:grid-cols-2 gap-5">
          {[1, 2, 3, 4].map(i => <div key={i} className="skeleton h-48 rounded-2xl" />)}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {filtered.map((scheme, i) => <SchemeCard key={i} scheme={scheme} />)}
        </div>
      )}
    </div>
  );
}
