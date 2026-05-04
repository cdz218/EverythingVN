'use client';

import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-black/40 backdrop-blur-xl border-b border-cyan-500/20">
      <Link href="/" className="font-bold text-lg bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        EVN
      </Link>
      <div className="flex gap-8 items-center">
        <Link href="#features" className="text-xs font-semibold text-gray-300 hover:text-cyan-400 uppercase tracking-wider transition-colors">
          Features
        </Link>
        <Link href="/admin" className="px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded hover:shadow-lg hover:shadow-cyan-500/50 transition-all uppercase tracking-wider">
          Admin
        </Link>
        <Link href="/dashboard" className="px-4 py-2 text-xs font-semibold text-black bg-gradient-to-r from-cyan-400 to-blue-400 rounded hover:shadow-lg hover:shadow-cyan-500/50 transition-all uppercase tracking-wider">
          Launch App
        </Link>
      </div>
    </nav>
  );
}
