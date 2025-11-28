import React from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';
import { COMPANY_INFO, SOCIALS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-bear-brown text-bear-cream pt-20 pb-10 scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-white mb-2">Coffee Bear</h3>
            <p className="text-bear-cream/70 font-sans">
              Silverton's community living room. <br/>
              Est. 2018.
            </p>
            <div className="flex gap-4 pt-4">
              {SOCIALS.map((social) => (
                <a 
                  key={social.platform} 
                  href={social.url} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/10 rounded-full hover:bg-bear-sage transition-colors"
                  aria-label={social.platform}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Location Column */}
          <div>
            <h4 className="text-lg font-serif font-bold text-white mb-6">Find Us</h4>
            <div className="space-y-4 text-bear-cream/80 font-sans">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="mt-1 flex-shrink-0 text-bear-sage" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={20} className="flex-shrink-0 text-bear-sage" />
                <a href={`tel:${COMPANY_INFO.phone.replace(/[^\d]/g, '')}`} className="hover:text-white transition-colors">
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={20} className="flex-shrink-0 text-bear-sage" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Hours Column */}
          <div>
            <h4 className="text-lg font-serif font-bold text-white mb-6">Hours</h4>
            <div className="space-y-4 text-bear-cream/80 font-sans">
              <div className="flex items-start gap-3">
                <Clock size={20} className="mt-1 flex-shrink-0 text-bear-sage" />
                <div>
                  <p className="font-bold text-white">Monday - Friday</p>
                  <p>{COMPANY_INFO.hours.weekdays}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 pl-8">
                <div>
                  <p className="font-bold text-white">Saturday - Sunday</p>
                  <p>{COMPANY_INFO.hours.weekends}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-stone-800 rounded-lg h-48 flex items-center justify-center relative overflow-hidden group">
            <img 
              src="https://picsum.photos/id/10/400/300" 
              alt="Map Location" 
              className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-60 transition-opacity"
            />
            <a 
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY_INFO.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 px-4 py-2 bg-bear-cream text-bear-brown font-bold rounded shadow hover:bg-white transition-colors text-sm"
            >
              Get Directions
            </a>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-bear-cream/50 font-sans">
          <p>&copy; {new Date().getFullYear()} Coffee Bear Silverton. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed with Alpine Soul.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;