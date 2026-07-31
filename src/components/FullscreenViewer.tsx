import React, { useState, useRef } from 'react';
import { Property } from '../types';
import { 
  Maximize2, 
  RotateCcw, 
  ChevronLeft, 
  ChevronRight, 
  Share2, 
  Check, 
  MapPin, 
  Bed, 
  Bath, 
  Maximize, 
  ArrowDown, 
  Sparkles,
  ExternalLink,
  Eye
} from 'lucide-react';

interface FullscreenViewerProps {
  activeProperty: Property;
  properties: Property[];
  onSelectProperty: (property: Property) => void;
  onOpenContactModal: () => void;
}

export const FullscreenViewer: React.FC<FullscreenViewerProps> = ({
  activeProperty,
  properties,
  onSelectProperty,
  onOpenContactModal,
}) => {
  const [iframeKey, setIframeKey] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentIndex = properties.findIndex((p) => p.id === activeProperty.id);

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + properties.length) % properties.length;
    onSelectProperty(properties[prevIndex]);
    setIsLoading(true);
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % properties.length;
    onSelectProperty(properties[nextIndex]);
    setIsLoading(true);
  };

  const handleReload = () => {
    setIsLoading(true);
    setIframeKey((prev) => prev + 1);
  };

  const handleToggleFullscreen = () => {
    if (containerRef.current) {
      if (!document.fullscreenElement) {
        containerRef.current.requestFullscreen().catch((err) => {
          console.warn('Fullscreen request failed:', err);
        });
      } else {
        document.exitFullscreen().catch((err) => {
          console.warn('Exit fullscreen failed:', err);
        });
      }
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(activeProperty.frameUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToCards = () => {
    const cardsSection = document.getElementById('properties-section');
    if (cardsSection) {
      cardsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="viewer-section" 
      className="relative w-full bg-[#181B1E] text-white overflow-hidden scroll-mt-20"
    >
      {/* Container height - Full screen feel (calc h-[85vh] or h-[88vh] on desktop) */}
      <div 
        ref={containerRef}
        className="relative w-full h-[78vh] sm:h-[84vh] lg:h-[88vh] min-h-[500px] max-h-[1050px] bg-[#1E2325]"
      >
        {/* Loading Indicator */}
        {isLoading && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#2D3436]/95 backdrop-blur-sm transition-opacity duration-500">
            <div className="w-12 h-12 rounded-full border-4 border-[#3D4548] border-t-[#9CAF88] animate-spin mb-4" />
            <div className="text-lg font-medium tracking-wide text-white">
              Loading Immersive Experience...
            </div>
            <div className="text-xs font-mono text-[#9CAF88] mt-1 tracking-wider uppercase">
              Source ID: {activeProperty.frameId} ({activeProperty.title})
            </div>
          </div>
        )}

        {/* Embedded Fullscreen Frame - Exact URL from prompt */}
        <iframe
          key={`${activeProperty.frameId}-${iframeKey}`}
          id="viewer"
          src={activeProperty.frameUrl}
          title={activeProperty.title}
          width="100%"
          height="100%"
          allow="fullscreen; xr-spatial-tracking"
          onLoad={() => setIsLoading(false)}
          className="w-full h-full border-0 block bg-[#1E2325]"
        />

        {/* Top Overlay Bar */}
        <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
          
          {/* Active Property Metadata Pill */}
          <div className="pointer-events-auto bg-[#2D3436]/85 backdrop-blur-md border border-[#434E51] rounded-full px-4 py-2 shadow-xl max-w-lg flex items-center gap-3">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shrink-0" />
            <span className="text-xs font-semibold text-white tracking-wider uppercase">
              LIVE INTERACTIVE VIEW:
            </span>
            <span className="text-xs font-medium text-[#9CAF88] truncate max-w-[200px]">
              {activeProperty.title}
            </span>
          </div>

          {/* Controls Bar */}
          <div className="pointer-events-auto flex items-center gap-2 bg-[#2D3436]/85 backdrop-blur-md border border-[#434E51] rounded-full p-1.5 shadow-xl">
            
            {/* Prev Property */}
            <button
              onClick={handlePrev}
              className="p-2 rounded-full text-gray-300 hover:text-white hover:bg-[#384144] transition-colors"
              title="Previous Property Tour"
              id="viewer-prev-btn"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Property Counter Indicator */}
            <span className="text-xs font-mono px-2 text-gray-300 font-medium">
              {currentIndex + 1} / {properties.length}
            </span>

            {/* Next Property */}
            <button
              onClick={handleNext}
              className="p-2 rounded-full text-gray-300 hover:text-white hover:bg-[#384144] transition-colors"
              title="Next Property Tour"
              id="viewer-next-btn"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="w-px h-5 bg-[#434E51] mx-0.5" />

            {/* Reload Frame */}
            <button
              onClick={handleReload}
              className="p-2 rounded-full text-gray-300 hover:text-white hover:bg-[#384144] transition-colors"
              title="Reload Embedded Frame"
              id="viewer-reload-btn"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Share Link */}
            <button
              onClick={handleShare}
              className="p-2 rounded-full text-gray-300 hover:text-white hover:bg-[#384144] transition-colors relative"
              title="Copy Frame Link"
              id="viewer-share-btn"
            >
              {copied ? <Check className="w-4 h-4 text-[#9CAF88]" /> : <Share2 className="w-4 h-4" />}
            </button>

            {/* Fullscreen Toggle */}
            <button
              onClick={handleToggleFullscreen}
              className="p-2 rounded-full bg-[#9CAF88] hover:bg-[#8A9C77] text-white font-medium transition-colors"
              title="Toggle Fullscreen Mode"
              id="viewer-fullscreen-btn"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Floating Bar */}
        <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-col sm:flex-row items-center justify-between gap-3 pointer-events-none">
          
          {/* Quick Specs Bar */}
          <div className="pointer-events-auto hidden sm:flex items-center gap-4 bg-[#2D3436]/90 backdrop-blur-md border border-[#434E51] rounded-full px-5 py-2.5 shadow-xl text-xs text-gray-200">
            <div className="flex items-center gap-1.5">
              <Bed className="w-3.5 h-3.5 text-[#9CAF88]" />
              <span>{activeProperty.beds} Beds</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-[#434E51]" />
            <div className="flex items-center gap-1.5">
              <Bath className="w-3.5 h-3.5 text-[#9CAF88]" />
              <span>{activeProperty.baths} Baths</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-[#434E51]" />
            <div className="flex items-center gap-1.5">
              <Maximize className="w-3.5 h-3.5 text-[#9CAF88]" />
              <span>{activeProperty.sqft}</span>
            </div>
          </div>

          {/* Action to Smooth Scroll to Cards Below */}
          <div className="pointer-events-auto flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={onOpenContactModal}
              className="hidden md:flex items-center gap-2 bg-[#384144] hover:bg-[#434E51] border border-[#4F5B5F] text-gray-100 text-xs px-4 py-2.5 rounded-full font-medium transition-colors shadow-lg uppercase tracking-wider"
              id="viewer-inquire-btn"
            >
              <span>Inquire Listing</span>
            </button>

            <button
              onClick={scrollToCards}
              className="w-full sm:w-auto bg-[#9CAF88] hover:bg-[#8A9C77] text-white font-medium text-xs px-5 py-2.5 rounded-full shadow-xl transition-all flex items-center justify-center gap-2 group uppercase tracking-wider"
              id="scroll-to-cards-btn"
            >
              <span>Select Exploration</span>
              <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
            </button>
          </div>

        </div>

      </div>

      {/* Sub-banner providing context */}
      <div className="bg-[#2D3436] border-t border-[#3D4548] py-3 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-300 font-sans">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#9CAF88]"></span>
            <span>Interactive 3D Gaussian Splat Model powered by Sight Real Estate Virtual Engine</span>
          </div>
          <div className="flex items-center gap-4 text-gray-400">
            <span>Use mouse or touch to rotate, pan & zoom inside full screen viewer</span>
          </div>
        </div>
      </div>
    </section>
  );
};
