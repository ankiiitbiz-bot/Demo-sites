import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const BearLogo = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M18.5 4c-1.1 0-2.1.3-3 .9C14.6 4.3 13.3 4 12 4s-2.6.3-3.5.9c-.9-.6-1.9-.9-3-.9C2.5 4 0 6.5 0 9.5c0 1.9 1 3.5 2.5 4.5C2.2 14.9 2 15.9 2 17c0 3.9 4.5 7 10 7s10-3.1 10-7c0-1.1-.2-2.1-.5-3 1.5-1 2.5-2.6 2.5-4.5C24 6.5 21.5 4 18.5 4zM12 20c-3 0-5.5-1.5-5.5-3.5S9 13 12 13s5.5 1.5 5.5 3.5S15 20 12 20z"/>
  </svg>
);

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { name: 'Experience', id: 'features' },
    { name: 'Menu', id: 'menu' },
    { name: 'Our Story', id: 'story' },
    { name: 'Find Us', id: 'contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 top-10 transition-all duration-300 ${
        isScrolled ? 'bg-bear-brown/95 backdrop-blur-sm py-4 shadow-lg' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a 
          href="#" 
          onClick={(e) => scrollToSection(e, 'top')}
          className="flex items-center gap-2 group"
        >
          <div className={`p-2 rounded-full ${isScrolled ? 'bg-bear-cream text-bear-brown' : 'bg-bear-brown text-bear-cream'}`}>
            <BearLogo className="w-6 h-6" />
          </div>
          <span className={`text-xl font-serif font-bold tracking-wide ${isScrolled ? 'text-bear-cream' : 'text-white'}`}>
            COFFEE BEAR
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={`#${link.id}`}
              onClick={(e) => scrollToSection(e, link.id)}
              className={`font-sans text-sm font-semibold uppercase tracking-wider hover:text-bear-accent transition-colors ${
                isScrolled ? 'text-bear-cream' : 'text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#menu"
            onClick={(e) => scrollToSection(e, 'menu')}
            className="px-6 py-2 bg-bear-sage text-white font-sans text-sm font-bold uppercase tracking-wider rounded hover:bg-opacity-90 transition-colors cursor-pointer"
          >
            Order Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-bear-brown border-t border-white/10 shadow-xl">
          <div className="flex flex-col p-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className="text-bear-cream font-serif text-lg text-center py-2"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;