import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Camera, Lightbulb, ShieldCheck, Users, ArrowRight, Star } from 'lucide-react';

const features = [
  { icon: Camera, title: 'AI Disease Scan', desc: 'Upload a photo and get instant disease diagnosis with treatment recommendations.', color: 'bg-green-100 text-green-700' },
  { icon: Lightbulb, title: 'Smart Recommendations', desc: 'Personalized fertilizer, irrigation, and harvest plans based on your soil and crop.', color: 'bg-amber-100 text-amber-700' },
  { icon: ShieldCheck, title: 'Government Schemes', desc: 'Discover PM-KISAN, PMFBY, and more. Check eligibility in under 2 minutes.', color: 'bg-blue-100 text-blue-700' },
  { icon: Users, title: 'Farmer Community', desc: 'Share insights, ask questions, and get AI-powered community responses.', color: 'bg-purple-100 text-purple-700' },
];

const testimonials = [
  { name: 'Ramesh Patil', location: 'Nashik, Maharashtra', text: 'Detected rice blast in my field before it spread. Saved at least 40% of my crop!', rating: 5 },
  { name: 'Kamla Devi', location: 'Lucknow, UP', text: 'Applied for PM-KISAN through the app. Got my money in 10 days without visiting any office.', rating: 5 },
  { name: 'Suresh Kumar', location: 'Patna, Bihar', text: 'The fertilizer recommendation was spot-on for my wheat. Better yield this season.', rating: 5 },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-green-700 flex items-center justify-center">
            <Leaf className="w-4 h-4 text-lime-300" />
          </div>
          <span className="text-xl font-bold text-green-800">AgriGrow AI</span>
        </div>
        <button onClick={() => navigate('/auth')} className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-5 py-2.5 rounded-full font-semibold text-sm transition-colors shadow-md shadow-green-200">
          Get Started <ArrowRight className="w-4 h-4" />
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-28 pb-20 px-6 overflow-hidden" style={{ background: 'linear-gradient(135deg, #064e3b 0%, #065f46 40%, #16a34a 100%)' }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 bg-white/10 text-lime-300 border border-lime-400/30 rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
            AI-Powered Agriculture for Bharat
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            Smart Farming<br />
            <span className="text-lime-300">Starts Here</span>
          </h1>
          <p className="text-lg md:text-xl text-green-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Diagnose crop diseases instantly, get personalized farming plans, discover government schemes, and connect with millions of farmers across India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigate('/auth')} className="flex items-center justify-center gap-2 bg-lime-400 hover:bg-lime-300 text-green-900 font-bold px-8 py-4 rounded-2xl text-lg transition-colors shadow-lg">
              Start for Free <ArrowRight className="w-5 h-5" />
            </button>
            <button onClick={() => navigate('/auth')} className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold px-8 py-4 rounded-2xl text-lg transition-colors">
              Watch Demo
            </button>
          </div>
          <div className="mt-10 flex justify-center gap-8 text-green-100 text-sm">
            <span className="flex items-center gap-1.5"><span className="text-lime-300 font-bold">50,000+</span> Farmers</span>
            <span className="flex items-center gap-1.5"><span className="text-lime-300 font-bold">95%</span> Accuracy</span>
            <span className="flex items-center gap-1.5"><span className="text-lime-300 font-bold">15+</span> Crop Types</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Everything Your Farm Needs</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">Designed for small-scale Indian farmers. Works on low-end phones. Available offline.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, desc, color }, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-lg">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Trusted by Farmers Across India</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-green-50 rounded-2xl p-6 border border-green-100">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-green-700 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Ready to Grow Smarter?</h2>
        <p className="text-green-200 mb-8 text-lg">Join thousands of farmers using AI to increase yield and income.</p>
        <button onClick={() => navigate('/auth')} className="bg-lime-400 hover:bg-lime-300 text-green-900 font-bold px-10 py-4 rounded-2xl text-lg transition-colors shadow-lg">
          Create Free Account
        </button>
      </section>

      <footer className="bg-green-900 text-green-300 text-center py-6 text-sm">
        © 2024 AgriGrow AI — Built for Bharat's Farmers
      </footer>
    </div>
  );
}
