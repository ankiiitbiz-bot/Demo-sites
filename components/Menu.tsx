import React from 'react';
import { MENU_CATEGORIES } from '../constants';

const Menu: React.FC = () => {
  return (
    <section id="menu" className="py-20 bg-bear-cream relative scroll-mt-24">
      {/* Background Texture Element */}
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent opacity-50 pointer-events-none" />

      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-bear-sage font-sans font-bold tracking-widest uppercase text-sm">Fuel Your Adventure</span>
          <h2 className="text-4xl md:text-5xl font-serif text-bear-brown font-bold mt-2 mb-6">Menu Highlights</h2>
          <p className="max-w-xl mx-auto text-bear-slate font-sans">
            Sourced with care, prepared with passion. Whether you need a pre-hike boost or a post-adventure treat.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {MENU_CATEGORIES.map((category, idx) => (
            <div key={idx} className="bg-white p-8 rounded shadow-sm border-t-4 border-bear-sage">
              <h3 className="text-2xl font-serif text-bear-brown font-bold mb-6 flex items-center justify-between">
                {category.title}
              </h3>
              <div className="space-y-6">
                {category.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="group">
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className={`text-lg font-bold font-serif ${item.highlight ? 'text-bear-sage' : 'text-bear-brown'}`}>
                        {item.name}
                      </h4>
                      {item.price && (
                        <span className="text-bear-accent font-sans font-bold text-sm ml-4 whitespace-nowrap">
                          {item.price}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-bear-slate font-sans leading-relaxed">
                      {item.description}
                    </p>
                    {itemIdx !== category.items.length - 1 && (
                      <div className="h-px bg-bear-cream mt-4 w-full" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;