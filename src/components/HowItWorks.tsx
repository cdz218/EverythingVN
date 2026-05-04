'use client';

export default function HowItWorks() {
  const steps = [
    {
      num: 1,
      title: 'Create Your Profile',
      description: 'Tell us about your travel style, interests, and preferences. No complicated forms—just a quick conversation.',
    },
    {
      num: 2,
      title: 'Get AI Recommendations',
      description: 'Our AI analyzes millions of data points to create a personalized itinerary just for you.',
    },
    {
      num: 3,
      title: 'Explore & Discover',
      description: 'Follow your itinerary, but stay flexible. Use our AI co-pilot to discover new places on the fly.',
    },
    {
      num: 4,
      title: 'Share & Connect',
      description: 'Share your experiences, get tips from locals, and build a community of fellow Vietnam enthusiasts.',
    }
  ];

  return (
    <section id="how-it-works" className="py-24 px-12 bg-cream2">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs uppercase font-semibold tracking-widest text-gold mb-4">How It Works</div>
          <h2 className="font-serif text-5xl font-light text-green mb-4">
            Your Journey in <em className="italic text-red">4 Simple Steps</em>
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="text-center">
              <div className="w-14 h-14 rounded-full bg-red text-white text-2xl font-serif font-semibold flex items-center justify-center mx-auto mb-4">
                {step.num}
              </div>
              <h3 className="font-serif text-xl font-semibold text-green mb-2">{step.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{step.description}</p>
              {idx < steps.length - 1 && (
                <div className="hidden lg:flex justify-center mt-8">
                  <div className="text-2xl text-gold">→</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
