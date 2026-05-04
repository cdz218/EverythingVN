'use client';

import Link from 'next/link';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden pt-28 px-8 pb-16 bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(0,255,255,.05) 25%, rgba(0,255,255,.05) 26%, transparent 27%, transparent 74%, rgba(0,255,255,.05) 75%, rgba(0,255,255,.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0,255,255,.05) 25%, rgba(0,255,255,.05) 26%, transparent 27%, transparent 74%, rgba(0,255,255,.05) 75%, rgba(0,255,255,.05) 76%, transparent 77%, transparent)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <div className="relative z-10 max-w-4xl">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-cyan-400 bg-cyan-500/10 px-4 py-2 rounded-full border border-cyan-500/30 mb-6">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          AI-POWERED TRAVEL
        </div>

        {/* Headline */}
        <h1 className="text-6xl md:text-7xl font-black leading-tight text-white mb-6">
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Explore Vietnam
          </span>
          <br />
          <span className="text-white">Smarter</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg text-gray-300 leading-relaxed max-w-2xl mb-8">
          AI-generated itineraries. Real-time translation. 24/7 intelligent co-pilot. Everything you need to discover Vietnam.
        </p>

        {/* CTA Buttons */}
        <div className="flex gap-4 flex-wrap">
          <Link href="/dashboard" className="px-8 py-3 text-sm font-bold text-black bg-gradient-to-r from-cyan-400 to-blue-400 rounded hover:shadow-2xl hover:shadow-cyan-500/50 transition-all hover:scale-105">
            Start Exploring →
          </Link>
          <button className="px-8 py-3 text-sm font-bold text-cyan-400 border-2 border-cyan-400/50 rounded hover:bg-cyan-400/10 transition-all">
            Learn More
          </button>
        </div>

        {/* Stats */}
        <div className="mt-16 pt-8 border-t border-cyan-500/20 flex gap-12">
          <div>
            <div className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">50K+</div>
            <div className="text-xs uppercase tracking-wider text-gray-400 mt-2">Users Worldwide</div>
          </div>
          <div>
            <div className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">15+</div>
            <div className="text-xs uppercase tracking-wider text-gray-400 mt-2">Destinations</div>
          </div>
          <div>
            <div className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">24/7</div>
            <div className="text-xs uppercase tracking-wider text-gray-400 mt-2">AI Support</div>
          </div>
        </div>
      </div>
    </section>
  );
}
