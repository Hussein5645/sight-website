import React, { useState, useRef } from 'react';
import { PROPERTIES } from './data/properties';
import { Property } from './types';
import { ContactModal } from './components/ContactModal';
import { 
  Maximize2, 
  RotateCcw, 
  Share2, 
  Check, 
  Box, 
  Layers, 
  Compass, 
  MessageSquare,
  Eye,
  Building2
} from 'lucide-react';

export default function App() {
  const [activeProperty, setActiveProperty] = useState<Property>(PROPERTIES[0]);
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);
  const [iframeKey, setIframeKey] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSelectProperty = (property: Property) => {
    if (property.id !== activeProperty.id) {
      setActiveProperty(property);
      setIsLoading(true);
    }
  };

  const handleReload = () => {
    setIsLoading(true);
    setIframeKey((prev) => prev + 1);
  };

  const handleToggleFullscreen = () => {
    if (containerRef.current) {
      if (!document.fullscreenElement) {
        containerRef.current.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(activeProperty.frameUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-screen h-screen bg-[#12181B] text-white overflow-hidden font-sans select-none"
    >
      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#182026]/95 backdrop-blur-md transition-opacity duration-300">
          <div className="w-10 h-10 rounded-full border-4 border-[#2C3B43] border-t-cyan-400 animate-spin mb-3 shadow-[0_0_15px_rgba(34,211,238,0.4)]" />
          <div className="text-xs font-mono text-cyan-400 tracking-widest uppercase animate-pulse">
            Loading Client Compound View...
          </div>
        </div>
      )}

      {/* Embedded 3D View - 100% Fullscreen Viewport */}
      <iframe
        key={`${activeProperty.frameId}-${iframeKey}`}
        id="viewer"
        src={activeProperty.frameUrl}
        title={activeProperty.frameId}
        width="100%"
        height="100%"
        allow="fullscreen; xr-spatial-tracking"
        onLoad={() => setIsLoading(false)}
        className="w-full h-full border-0 block bg-[#12181B]"
      />

      {/* Floating Top Header Bar */}
      <header className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        
        {/* Minimal Floating Brand & Client Compound Tag */}
        <div className="pointer-events-auto bg-[#182026]/90 backdrop-blur-md border border-[#2C3B43] rounded-full px-4 py-2 shadow-2xl flex items-center gap-3">
          <div className="w-7 h-7 rounded-full bg-cyan-400 text-[#12181B] flex items-center justify-center font-bold text-xs shadow-sm shadow-cyan-500/30">
            S
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold tracking-wider text-xs sm:text-sm text-white">
              SIGHT
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
            <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase hidden sm:inline-block border-l border-[#2C3B43] pl-2.5">
              Client Residential Compounds
            </span>
          </div>
        </div>

        {/* Minimal Floating Viewport Actions */}
        <div className="pointer-events-auto flex items-center gap-2 bg-[#182026]/90 backdrop-blur-md border border-[#2C3B43] rounded-full p-1.5 shadow-2xl">
          <button
            onClick={handleReload}
            className="p-2 rounded-full text-gray-300 hover:text-cyan-400 hover:bg-[#222E36] transition-colors"
            title="Reload Frame"
            id="reload-frame-btn"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={handleShare}
            className="p-2 rounded-full text-gray-300 hover:text-cyan-400 hover:bg-[#222E36] transition-colors"
            title="Copy Frame Link"
            id="share-frame-btn"
          >
            {copied ? <Check className="w-4 h-4 text-cyan-400" /> : <Share2 className="w-4 h-4" />}
          </button>

          <button
            onClick={handleToggleFullscreen}
            className="p-2 rounded-full bg-[#222E36] hover:bg-[#2C3B43] text-gray-200 hover:text-cyan-400 transition-colors"
            title="Toggle Fullscreen"
            id="toggle-fullscreen-btn"
          >
            <Maximize2 className="w-4 h-4" />
          </button>

          <div className="w-px h-4 bg-[#2C3B43] mx-0.5" />

          <button
            onClick={() => setIsContactOpen(true)}
            className="p-2 rounded-full bg-cyan-400 hover:bg-cyan-300 text-[#12181B] transition-colors shadow-[0_0_12px_rgba(34,211,238,0.3)]"
            title="Inquire Compound"
            id="open-inquire-btn"
          >
            <MessageSquare className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Floating Selector Cards above Embedded View (NO text, NO names, NO photo images) */}
      <div className="absolute bottom-6 left-0 right-0 z-20 flex flex-col items-center justify-center px-4 pointer-events-none gap-2">
        
        {/* Floating Label for Client Compounds */}
        <div className="pointer-events-auto flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#182026]/80 backdrop-blur-md border border-cyan-400/30 text-[10px] font-mono font-medium text-cyan-400 tracking-widest uppercase shadow-lg">
          <Building2 className="w-3 h-3 text-cyan-400" />
          <span>Client Residential Compounds</span>
        </div>

        {/* Floating Icon Cards */}
        <div className="pointer-events-auto flex items-center gap-3 bg-[#182026]/70 backdrop-blur-lg border border-[#2C3B43]/80 p-2.5 rounded-2xl shadow-2xl max-w-full overflow-x-auto">
          {PROPERTIES.map((prop, idx) => {
            const isActive = prop.id === activeProperty.id;
            const CardIcon = [Box, Layers, Compass, Eye][idx % 4];

            return (
              <button
                key={prop.id}
                onClick={() => handleSelectProperty(prop)}
                title={`Client Compound ${idx + 1}`}
                className={`group relative w-16 sm:w-20 h-16 sm:h-20 rounded-xl flex flex-col items-center justify-center gap-1.5 transition-all duration-300 ${
                  isActive
                    ? 'bg-[#182026] border-2 border-cyan-400 shadow-lg shadow-cyan-500/25 scale-105'
                    : 'bg-[#182026]/80 hover:bg-[#222E36] border border-[#2C3B43] hover:border-cyan-400/60 opacity-80 hover:opacity-100'
                }`}
                id={`floating-card-${prop.frameId}`}
              >
                {/* Active Indicator LED */}
                <div className={`w-2 h-2 rounded-full transition-colors ${
                  isActive ? 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)] animate-pulse' : 'bg-gray-500/40 group-hover:bg-cyan-400/50'
                }`} />

                {/* Minimalist Graphic Icon (NO text, NO names, NO photos) */}
                <CardIcon className={`w-5 h-5 transition-transform group-hover:scale-110 ${
                  isActive ? 'text-cyan-400' : 'text-gray-300'
                }`} />

                {/* Minimal Frame Step Bar */}
                <div className="flex items-center gap-1">
                  {[0, 1, 2, 3].map((stepIdx) => (
                    <div 
                      key={stepIdx} 
                      className={`h-1 rounded-full transition-all ${
                        stepIdx === idx 
                          ? (isActive ? 'w-3 bg-cyan-400' : 'w-2 bg-gray-400') 
                          : 'w-1 bg-gray-600/40'
                      }`} 
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Contact Advisory Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        activeProperty={activeProperty}
        properties={PROPERTIES}
      />
    </div>
  );
}
