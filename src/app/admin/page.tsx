'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple password check (change to env variable in production)
    if (password === 'admin123') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Incorrect password');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-8">
            <h1 className="text-3xl font-black text-white mb-2">Admin</h1>
            <p className="text-gray-400 mb-8">Enter password to manage content</p>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-black border border-cyan-500/30 text-white placeholder:text-gray-500 focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
              
              {error && <p className="text-red-400 text-sm">{error}</p>}
              
              <button
                type="submit"
                className="w-full px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-bold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
              >
                Login
              </button>
            </form>
            
            <div className="mt-6 pt-6 border-t border-cyan-500/20">
              <Link href="/" className="text-cyan-400 hover:text-cyan-300 text-sm transition-colors">
                ← Back to Website
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      {/* Header */}
      <header className="border-b border-cyan-500/20 p-6 bg-black/40">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
          <button
            onClick={() => {
              setIsAuthenticated(false);
              setPassword('');
            }}
            className="px-4 py-2 text-gray-400 hover:text-cyan-400 transition-colors text-sm"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Hero Content */}
          <Link href="/admin/hero">
            <div className="p-6 rounded-lg border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 hover:border-cyan-400/50 hover:bg-cyan-500/20 transition-all cursor-pointer">
              <div className="text-2xl mb-2">🎯</div>
              <h2 className="text-white font-bold mb-2">Hero Section</h2>
              <p className="text-gray-400 text-sm">Edit headline, subheading, and CTAs</p>
            </div>
          </Link>

          {/* Features */}
          <Link href="/admin/features">
            <div className="p-6 rounded-lg border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 hover:border-cyan-400/50 hover:bg-cyan-500/20 transition-all cursor-pointer">
              <div className="text-2xl mb-2">✨</div>
              <h2 className="text-white font-bold mb-2">Features</h2>
              <p className="text-gray-400 text-sm">Manage feature cards and descriptions</p>
            </div>
          </Link>

          {/* Navigation */}
          <Link href="/admin/navigation">
            <div className="p-6 rounded-lg border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 hover:border-cyan-400/50 hover:bg-cyan-500/20 transition-all cursor-pointer">
              <div className="text-2xl mb-2">🧭</div>
              <h2 className="text-white font-bold mb-2">Navigation</h2>
              <p className="text-gray-400 text-sm">Update menu items and branding</p>
            </div>
          </Link>

          {/* Settings */}
          <Link href="/admin/settings">
            <div className="p-6 rounded-lg border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 hover:border-cyan-400/50 hover:bg-cyan-500/20 transition-all cursor-pointer">
              <div className="text-2xl mb-2">⚙️</div>
              <h2 className="text-white font-bold mb-2">Settings</h2>
              <p className="text-gray-400 text-sm">Global app configuration</p>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
}
