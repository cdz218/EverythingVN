'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Settings() {
  const [settings, setSettings] = useState({
    siteName: 'Everything Vietnam',
    siteDescription: 'Your AI-powered Vietnam travel companion',
    brandColor: '#00bfff',
    contactEmail: 'hello@vietnameverything.com'
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem('settings', JSON.stringify(settings));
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
          <h1 className="text-2xl font-bold text-white">Settings</h1>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto p-6">
        <div className="space-y-6">
          {/* Site Name */}
          <div>
            <label className="block text-white font-semibold mb-2">Site Name</label>
            <input
              type="text"
              value={settings.siteName}
              onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-black border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </div>

          {/* Site Description */}
          <div>
            <label className="block text-white font-semibold mb-2">Site Description</label>
            <textarea
              value={settings.siteDescription}
              onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 rounded-lg bg-black border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </div>

          {/* Brand Color */}
          <div>
            <label className="block text-white font-semibold mb-2">Brand Color</label>
            <div className="flex gap-4">
              <input
                type="color"
                value={settings.brandColor}
                onChange={(e) => setSettings({ ...settings, brandColor: e.target.value })}
                className="w-20 h-12 rounded-lg cursor-pointer"
              />
              <input
                type="text"
                value={settings.brandColor}
                readOnly
                className="flex-1 px-4 py-3 rounded-lg bg-gray-900 border border-cyan-500/30 text-white"
              />
            </div>
          </div>

          {/* Contact Email */}
          <div>
            <label className="block text-white font-semibold mb-2">Contact Email</label>
            <input
              type="email"
              value={settings.contactEmail}
              onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-black border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </div>

          {/* Save Button */}
          <div className="flex gap-4 pt-6">
            <button
              onClick={handleSave}
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-bold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
            >
              Save Settings
            </button>
            {saved && <p className="text-green-400 flex items-center">✓ Saved successfully</p>}
          </div>
        </div>
      </main>
    </div>
  );
}
