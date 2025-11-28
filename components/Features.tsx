import React from 'react';
import { FEATURES } from '../constants';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 md:py-32 bg-white scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-bear-brown font-bold mb-4">The Basecamp Experience</h2>
          <div className="w-24 h-1 bg-bear-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {FEATURES.map((feature, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center p-8 bg-bear-cream/30 rounded-xl border border-bear-brown/5 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-16 h-16 bg-bear-brown rounded-full flex items-center justify-center text-bear-accent mb-6 shadow-md">
                <feature.icon size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-serif text-bear-brown font-bold mb-4">{feature.title}</h3>
              <p className="text-bear-slate font-sans leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;