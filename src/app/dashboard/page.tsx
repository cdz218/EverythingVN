'use client';

export default function Dashboard() {
  const handleChatClick = () => {
    // Scroll to trigger chat button or dispatch event
    const chatButton = document.querySelector('button[title="Open AI Chat"]') as HTMLButtonElement;
    if (chatButton) {
      chatButton.click();
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-black text-white mb-2">Welcome to Vietnam</h1>
          <p className="text-gray-400">Your AI-powered travel companion awaits</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-lg border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 hover:border-cyan-400/50 hover:bg-cyan-500/20 transition-all cursor-pointer">
            <div className="text-3xl mb-3">📍</div>
            <h3 className="text-white font-bold mb-2">Plan Your Trip</h3>
            <p className="text-gray-400 text-sm">Let AI create a personalized itinerary just for you</p>
          </div>
          
          <div 
            onClick={handleChatClick}
            className="p-6 rounded-lg border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 hover:border-cyan-400/50 hover:bg-cyan-500/20 transition-all cursor-pointer hover:bg-cyan-500/20"
          >
            <div className="text-3xl mb-3">💬</div>
            <h3 className="text-white font-bold mb-2">Ask AI Anything</h3>
            <p className="text-gray-400 text-sm">Get instant answers about Vietnam 24/7</p>
          </div>
          
          <div className="p-6 rounded-lg border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 hover:border-cyan-400/50 hover:bg-cyan-500/20 transition-all cursor-pointer">
            <div className="text-3xl mb-3">🗺️</div>
            <h3 className="text-white font-bold mb-2">Explore</h3>
            <p className="text-gray-400 text-sm">Discover hidden gems and local hotspots</p>
          </div>
        </div>
      </div>
    </main>
  );
}
