import React from 'react';
import { Building2, ArrowUp, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2D3436] text-gray-300 border-t border-[#3D4548] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#3D4548]">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-sm bg-[#9CAF88] text-white flex items-center justify-center font-bold text-base">
                S
              </div>
              <span className="font-semibold tracking-wider text-lg text-white">
                SIGHT <span className="font-light opacity-80 text-xs tracking-widest ml-1">REAL ESTATE</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
              Pioneering 3D spatial tour real estate prototypes with immersive Gaussian Splatting technology. Clean, minimal aesthetic using a cohesive soft sage and charcoal palette.
            </p>
          </div>

          {/* Quick Nav */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono text-[#9CAF88] uppercase tracking-wider">Navigation</div>
            <ul className="space-y-2 text-xs uppercase tracking-wider font-medium">
              <li>
                <a href="#viewer-section" className="hover:text-[#9CAF88] transition-colors">3D Interactive Viewer</a>
              </li>
              <li>
                <a href="#properties-section" className="hover:text-[#9CAF88] transition-colors">Curated Collection</a>
              </li>
              <li>
                <a href="#about-section" className="hover:text-[#9CAF88] transition-colors">About Sight</a>
              </li>
              <li>
                <a href="#contact-section" className="hover:text-[#9CAF88] transition-colors">Private Advisory</a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-mono text-[#9CAF88] uppercase tracking-wider">Advisory Headquarters</div>
            <div className="space-y-2 text-xs text-gray-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#9CAF88]" />
                <span>9400 Wilshire Boulevard, Beverly Hills, CA 90212</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#9CAF88]" />
                <span>+1 (310) 892-3000</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#9CAF88]" />
                <span>inquiries@sightrealestate.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Rights & Scroll to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            © {new Date().getFullYear()} Sight Real Estate. All rights reserved. Professional Polish Prototype.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs text-[#9CAF88] hover:text-white transition-colors bg-[#384144] px-4 py-2 rounded-full border border-[#4F5B5F] uppercase tracking-wider font-medium"
            id="footer-scroll-top-btn"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
