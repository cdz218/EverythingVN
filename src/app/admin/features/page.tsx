'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function FeaturesEditor() {
  const [features, setFeatures] = useState([
    { icon: '✨', title: 'Smart Itineraries', description: 'AI-generated travel plans that adapt to your style' },
    { icon: '🌍', title: 'Real-Time Translation', description: 'Instant Vietnamese-English translation, anywhere' },
    { icon: '🤖', title: 'AI Co-Pilot', description: 'Ask anything. Available 24/7 to help you explore' },
    { icon: '📍', title: 'Local Insights', description: 'Discover hidden gems and authentic experiences' },
    { icon: '🗺️', title: 'Offline Maps', description: 'Explore confidently without an internet connection' },
    { icon: '💳', title: 'Smart Booking', description: 'Curated hotels, tours, and experiences with best prices' }
  ]);
  const [saved, setSaved] = useState(false);

  const updateFeature = (index: number, field: string, value: string) => {
    const updated = [...features];
    updated[index] = { ...updated[index], [field]: value };
    setFeatures(updated);
  };

  const handleSave = () => {
    localStorage.setItem('features', JSON.stringify(features));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      {/* Header */}
      <header className="border-b border-cyan-500/20 p-6 bg-black/40">
        <div className="max-w-6xl mx-auto">
          <Link href="/admin" className="text-cyan-400 hover:text-cyan-300 text-sm mb-4 inline-block transition-colors">
            ← Back to Admin
          </Link>
          <h1 className="text-2xl font-bold text-white">Edit Features</h1>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto p-6">
        <div className="space-y-6">
          {features.map((feature, idx) => (
            <div key={idx} className="p-6 rounded-lg border border-cyan-500/20 bg-black">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white font-semibold mb-2">Icon (emoji)</label>
                  <input
                    type="text"
                    maxLength={2}
                    value={feature.icon}
                    onChange={(e) => updateFeature(idx, 'icon', e.target.value)}
                    className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400 text-2xl text-center"
                  />
                </div>
                <div>
                  <label className="block text-white font-semibold mb-2">Title</label>
                  <input
                    type="text"
                    value={feature.title}
                    onChange={(e) => updateFeature(idx, 'title', e.target.value)}
                    className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label className="block text-white font-semibold mb-2">Description</label>
                <textarea
                  value={feature.description}
                  onChange={(e) => updateFeature(idx, 'description', e.target.value)}
                  rows={2}
                  className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>
          ))}

          {/* Save Button */}
          <div className="flex gap-4">
            <button
              onClick={handleSave}
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-bold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
            >
              Save Changes
            </button>
            {saved && <p className="text-green-400 flex items-center">✓ Saved successfully</p>}
          </div>
        </div>
      </main>
    </div>
  );
}
