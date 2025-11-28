import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center text-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/29/1920/1080" 
          alt="San Juan Mountains View" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bear-brown/60 to-bear-brown/30 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 max-w-4xl pt-32">
        <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-white/80 text-sm font-sans tracking-[0.2em] uppercase mb-6 backdrop-blur-sm">
          Welcome to Silverton, CO
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white font-bold leading-tight mb-6 shadow-sm">
          Coffee at <br/>
          <span className="text-bear-accent italic">9,318 Feet</span>
        </h1>
        <p className="text-lg md:text-xl text-bear-cream/90 font-sans max-w-2xl mx-auto mb-10 leading-relaxed">
          Silverton’s only rooftop patio. Your cozy home base for coffee, burritos, and breathtaking views.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="#menu" 
            onClick={(e) => scrollToSection(e, 'menu')}
            className="px-8 py-4 bg-bear-sage text-white font-sans font-bold uppercase tracking-widest rounded hover:bg-stone-600 transition-all duration-300 w-full sm:w-auto shadow-lg hover:shadow-xl transform hover:-translate-y-1 cursor-pointer"
          >
            See Our Menu
          </a>
          <a 
            href="#contact" 
            onClick={(e) => scrollToSection(e, 'contact')}
            className="px-8 py-4 bg-transparent border-2 border-white text-white font-sans font-bold uppercase tracking-widest rounded hover:bg-white hover:text-bear-brown transition-all duration-300 w-full sm:w-auto cursor-pointer"
          >
            Find Us
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50">
        <ArrowDown size={32} />
      </div>
    </section>
  );
};

export default Hero;