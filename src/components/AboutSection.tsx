import React from 'react';
import { Box, ShieldCheck, Compass, Sparkles, Building2, ArrowUpRight } from 'lucide-react';

interface AboutSectionProps {
  onOpenContactModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenContactModal }) => {
  return (
    <section 
      id="about-section" 
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#2D3436] text-white border-t border-[#3D4548] relative overflow-hidden scroll-mt-20"
    >
      {/* Decorative Subtle Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#384144_1px,transparent_1px),linear-gradient(to_bottom,#384144_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & Vision */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9CAF88]/20 border border-[#9CAF88]/30 text-[#9CAF88] text-xs font-mono font-medium tracking-widest uppercase mb-4">
              <Building2 className="w-3.5 h-3.5" />
              About Sight Real Estate
            </div>
            
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-wider text-white leading-tight">
              A New Horizon in Spatial Real Estate
            </h2>

            <p className="mt-6 text-xs sm:text-sm text-gray-300 leading-relaxed">
              Sight Real Estate represents the intersection of high architectural craft and cutting-edge spatial capture technology. We replace static photography with full 3D Gaussian Splatting scenes, empowering buyers worldwide to experience properties with millimeter precision and atmospheric depth.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenContactModal}
                className="bg-[#9CAF88] hover:bg-[#8A9C77] text-white font-medium text-xs px-6 py-3.5 rounded-full transition-all shadow-lg flex items-center justify-center gap-2 uppercase tracking-wider"
                id="about-inquire-btn"
              >
                <span>Connect With Agent</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              
              <a
                href="#viewer-section"
                className="bg-[#384144] hover:bg-[#434E51] border border-[#4F5B5F] text-gray-200 font-medium text-xs px-6 py-3.5 rounded-full transition-colors text-center uppercase tracking-wider"
              >
                Launch Virtual Engine
              </a>
            </div>
          </div>

          {/* Right Column: 4 Pillars Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Pillar 1 */}
            <div className="p-6 rounded-xl bg-[#384144]/60 border border-[#4F5B5F] hover:border-[#9CAF88] transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#9CAF88]/20 border border-[#9CAF88]/30 text-[#9CAF88] flex items-center justify-center mb-4">
                <Box className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-2 uppercase tracking-wider">
                Spatial 3D Precision
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Our spatial tours render complete lightfield volumes, allowing fluid movement and natural light evaluation at any hour of the day.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="p-6 rounded-xl bg-[#384144]/60 border border-[#4F5B5F] hover:border-[#9CAF88] transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#9CAF88]/20 border border-[#9CAF88]/30 text-[#9CAF88] flex items-center justify-center mb-4">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-2 uppercase tracking-wider">
                Curated Luxury Works
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                We represent a selective portfolio of residential masterpieces designed by award-winning global architects and studios.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="p-6 rounded-xl bg-[#384144]/60 border border-[#4F5B5F] hover:border-[#9CAF88] transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#9CAF88]/20 border border-[#9CAF88]/30 text-[#9CAF88] flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-2 uppercase tracking-wider">
                Verified Material Quality
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Every listing is audited for structural integrity, environmental efficiency, and architectural provenance.
              </p>
            </div>

            {/* Pillar 4 */}
            <div className="p-6 rounded-xl bg-[#384144]/60 border border-[#4F5B5F] hover:border-[#9CAF88] transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#9CAF88]/20 border border-[#9CAF88]/30 text-[#9CAF88] flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-2 uppercase tracking-wider">
                Bespoke Advisory
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Our private client advisors facilitate international acquisition, spatial customization, and concierge property management.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
