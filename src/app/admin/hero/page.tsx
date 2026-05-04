'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function HeroEditor() {
  const [heroContent, setHeroContent] = useState({
    headline: 'Explore Vietnam Smarter',
    subheadline: 'AI-generated itineraries. Real-time translation. 24/7 intelligent co-pilot. Everything you need to discover Vietnam.',
    cta1Text: 'Start Exploring →',
    cta2Text: 'Learn More'
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem('heroContent', JSON.stringify(heroContent));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      {/* Header */}
      <header className="border-b border-cyan-500/20 p-6 bg-black/40">
        <div className="max-w-4xl mx-auto">
          <Link href="/admin" className="text-cyan-400 hover:text-cyan-300 text-sm mb-4 inline-block transition-colors">
            ← Back to Admin
          </Link>
          <h1 className="text-2xl font-bold text-white">Edit Hero Section</h1>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto p-6">
        <div className="space-y-6">
          {/* Headline */}
          <div>
            <label className="block text-white font-semibold mb-2">Headline</label>
            <input
              type="text"
              value={heroContent.headline}
              onChange={(e) => setHeroContent({ ...heroContent, headline: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-black border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400 transition-colors"
            />
            <p className="text-gray-400 text-sm mt-2">Keep it short and impactful</p>
          </div>

          {/* Subheadline */}
          <div>
            <label className="block text-white font-semibold mb-2">Subheadline</label>
            <textarea
              value={heroContent.subheadline}
              onChange={(e) => setHeroContent({ ...heroContent, subheadline: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 rounded-lg bg-black border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400 transition-colors"
            />
            <p className="text-gray-400 text-sm mt-2">Main value proposition</p>
          </div>

          {/* CTA Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white font-semibold mb-2">Primary CTA Text</label>
              <input
                type="text"
                value={heroContent.cta1Text}
                onChange={(e) => setHeroContent({ ...heroContent, cta1Text: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-black border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400 transition-colors"
              />
            </div>
            <div>
              <label className="block text-white font-semibold mb-2">Secondary CTA Text</label>
              <input
                type="text"
                value={heroContent.cta2Text}
                onChange={(e) => setHeroContent({ ...heroContent, cta2Text: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-black border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400 transition-colors"
              />
            </div>
          </div>

          {/* Preview */}
          <div className="mt-8 p-6 rounded-lg border border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-blue-500/5">
            <h3 className="text-white font-semibold mb-4">Preview</h3>
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-white">{heroContent.headline}</h2>
              <p className="text-gray-300">{heroContent.subheadline}</p>
              <div className="flex gap-4">
                <button className="px-6 py-2 bg-gradient-to-r from-cyan-400 to-blue-400 text-black rounded font-bold text-sm">
                  {heroContent.cta1Text}
                </button>
                <button className="px-6 py-2 border-2 border-cyan-400 text-cyan-400 rounded font-bold text-sm">
                  {heroContent.cta2Text}
                </button>
              </div>
            </div>
          </div>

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
