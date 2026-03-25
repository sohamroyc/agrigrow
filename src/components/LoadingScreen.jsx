import React from 'react';
import { Leaf } from 'lucide-react';

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-green-50 flex flex-col items-center justify-center z-50">
      <div className="relative mb-6">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center animate-pulse-green">
          <Leaf className="w-10 h-10 text-green-600" />
        </div>
      </div>
      <h2 className="text-2xl font-bold text-green-800 mb-2">AgriGrow AI</h2>
      <p className="text-green-600 text-sm">Loading your farm dashboard...</p>
      <div className="mt-6 flex gap-2">
        {[0, 1, 2].map(i => (
          <div key={i} className="w-2 h-2 rounded-full bg-green-500 animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
    </div>
  );
}
