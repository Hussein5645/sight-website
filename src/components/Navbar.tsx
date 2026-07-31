import React, { useState } from 'react';
import { Property } from '../types';
import { Building2, ChevronDown, Sparkles, MapPin, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  properties: Property[];
  activeProperty: Property;
  onSelectProperty: (property: Property) => void;
  onOpenContactModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  properties,
  activeProperty,
  onSelectProperty,
  onOpenContactModal,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#2D3436] text-white border-b border-[#3D4548] shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo */}
          <button 
            onClick={() => scrollToSection('viewer-section')}
            className="flex items-center gap-3 text-left group focus:outline-none"
            id="brand-logo-btn"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-sm bg-[#9CAF88] text-white flex items-center justify-center font-bold text-base transition-transform group-hover:scale-105 shadow-sm">
              S
            </div>
            <div>
              <div className="font-semibold tracking-wider text-base sm:text-lg text-white group-hover:text-[#9CAF88] transition-colors">
                SIGHT <span className="font-light opacity-80 text-xs tracking-widest ml-1">REAL ESTATE</span>
              </div>
            </div>
          </button>

          {/* Center Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs sm:text-sm tracking-widest font-medium text-gray-300 uppercase">
            <button
              onClick={() => scrollToSection('viewer-section')}
              className="text-[#9CAF88] hover:text-white transition-colors flex items-center gap-1.5 font-semibold"
              id="nav-viewer-link"
            >
              <span className="w-2 h-2 rounded-full bg-[#9CAF88] animate-pulse"></span>
              Interactive View
            </button>
            <button
              onClick={() => scrollToSection('properties-section')}
              className="hover:text-[#9CAF88] transition-colors"
              id="nav-properties-link"
            >
              Collection
            </button>
            <button
              onClick={() => scrollToSection('about-section')}
              className="hover:text-[#9CAF88] transition-colors"
              id="nav-about-link"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('contact-section')}
              className="hover:text-[#9CAF88] transition-colors"
              id="nav-contact-link"
            >
              Contact
            </button>
          </nav>

          {/* Right Actions: Active Frame Selector Dropdown & CTA */}
          <div className="hidden lg:flex items-center gap-4">
            
            {/* Active Property Dropdown */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2.5 bg-[#384144] hover:bg-[#434E51] border border-[#4F5B5F] text-xs font-medium px-3.5 py-2 rounded-full transition-all text-gray-200"
                id="active-property-dropdown-btn"
              >
                <span className="w-2 h-2 rounded-full bg-[#9CAF88]"></span>
                <span className="text-[#9CAF88] font-mono uppercase text-[10px] tracking-wider">Active:</span>
                <span className="font-medium text-white truncate max-w-[130px]">{activeProperty.title}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {dropdownOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setDropdownOpen(false)} 
                  />
                  <div className="absolute right-0 mt-2 w-80 rounded-xl bg-[#2D3436] border border-[#434E51] shadow-2xl z-20 overflow-hidden py-1">
                    <div className="px-3.5 py-2 text-[11px] font-mono uppercase tracking-wider text-[#9CAF88] border-b border-[#3D4548]">
                      Select Spatial Tour Frame
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {properties.map((prop) => {
                        const isSelected = prop.id === activeProperty.id;
                        return (
                          <button
                            key={prop.id}
                            onClick={() => {
                              onSelectProperty(prop);
                              setDropdownOpen(false);
                              scrollToSection('viewer-section');
                            }}
                            className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between text-xs transition-colors ${
                              isSelected
                                ? 'bg-[#9CAF88]/20 text-white font-medium border-l-2 border-[#9CAF88]'
                                : 'text-gray-300 hover:bg-[#384144]'
                            }`}
                          >
                            <div className="truncate pr-2">
                              <div className="truncate font-medium">{prop.title}</div>
                              <div className="text-[10px] text-gray-400 truncate flex items-center gap-1 mt-0.5">
                                <MapPin className="w-2.5 h-2.5 text-[#9CAF88]" />
                                {prop.city}
                              </div>
                            </div>
                            <span className="text-[11px] font-mono text-[#9CAF88] shrink-0 font-medium">
                              {prop.price}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Private Viewing CTA Button */}
            <button
              onClick={onOpenContactModal}
              className="bg-[#9CAF88] hover:bg-[#8A9C77] text-white font-medium text-xs px-4 py-2 rounded-full transition-all shadow-sm flex items-center gap-1.5 tracking-wider uppercase"
              id="schedule-viewing-btn"
            >
              <span>Schedule Viewing</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenContactModal}
              className="bg-[#9CAF88] text-white font-medium text-xs px-3 py-1.5 rounded-full"
            >
              Inquire
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-[#384144]"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#2D3436] border-b border-[#3D4548] px-4 pt-3 pb-6 space-y-4">
          <div className="text-[11px] font-mono text-[#9CAF88] uppercase tracking-wider">
            Active Property Tour
          </div>
          <div className="grid grid-cols-1 gap-2">
            {properties.map((prop) => (
              <button
                key={prop.id}
                onClick={() => {
                  onSelectProperty(prop);
                  setMobileMenuOpen(false);
                  scrollToSection('viewer-section');
                }}
                className={`p-3 rounded-lg text-left text-xs transition-colors flex justify-between items-center ${
                  prop.id === activeProperty.id
                    ? 'bg-[#9CAF88] text-white font-medium'
                    : 'bg-[#384144] text-gray-200 hover:bg-[#434E51]'
                }`}
              >
                <div>
                  <div className="font-semibold">{prop.title}</div>
                  <div className="text-[10px] opacity-80">{prop.city}</div>
                </div>
                <div className="font-mono">{prop.price}</div>
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-[#3D4548] flex flex-col gap-2 font-medium text-sm">
            <button
              onClick={() => scrollToSection('viewer-section')}
              className="text-left py-2 text-gray-200 hover:text-white"
            >
              3D Spatial View
            </button>
            <button
              onClick={() => scrollToSection('properties-section')}
              className="text-left py-2 text-gray-200 hover:text-white"
            >
              Property Collection
            </button>
            <button
              onClick={() => scrollToSection('about-section')}
              className="text-left py-2 text-gray-200 hover:text-white"
            >
              About Sight
            </button>
            <button
              onClick={() => scrollToSection('contact-section')}
              className="text-left py-2 text-gray-200 hover:text-white"
            >
              Contact Agent
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
