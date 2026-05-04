'use client';

export default function Features() {
  const features = [
    {
      icon: '✨',
      title: 'Smart Itineraries',
      description: 'AI-generated travel plans that adapt to your style'
    },
    {
      icon: '🌍',
      title: 'Real-Time Translation',
      description: 'Instant Vietnamese-English translation, anywhere'
    },
    {
      icon: '🤖',
      title: 'AI Co-Pilot',
      description: 'Ask anything. Available 24/7 to help you explore'
    },
    {
      icon: '📍',
      title: 'Local Insights',
      description: 'Discover hidden gems and authentic experiences'
    },
    {
      icon: '🗺️',
      title: 'Offline Maps',
      description: 'Explore confidently without an internet connection'
    },
    {
      icon: '💳',
      title: 'Smart Booking',
      description: 'Curated hotels, tours, and experiences with best prices'
    }
  ];

  return (
    <section id="features" className="py-24 px-8 bg-black border-t border-cyan-500/20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Everything You Need
          </h2>
          <p className="text-gray-300">
            Cutting-edge AI meets authentic travel experiences
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="group p-6 rounded-lg border border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all duration-300"
            >
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h3 className="text-white font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
