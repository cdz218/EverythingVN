'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-cyan-500/20 py-8 px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <p className="text-gray-400 text-sm">© 2026 Everything Vietnam. Powered by AI.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">Privacy</a>
          <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">Terms</a>
          <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">Contact</a>
        </div>
      </div>
    </footer>
  );
}
