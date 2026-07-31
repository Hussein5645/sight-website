import React, { useState } from 'react';
import { Property } from '../types';
import { 
  Check, 
  Play, 
  MapPin, 
  Bed, 
  Bath, 
  Maximize, 
  ArrowUpRight, 
  Sparkles, 
  Info,
  Calendar,
  Compass,
  SlidersHorizontal
} from 'lucide-react';

interface PropertyCardsProps {
  properties: Property[];
  activeProperty: Property;
  onSelectProperty: (property: Property) => void;
  onOpenDetailsModal: (property: Property) => void;
}

export const PropertyCards: React.FC<PropertyCardsProps> = ({
  properties,
  activeProperty,
  onSelectProperty,
  onOpenDetailsModal,
}) => {
  const [filterType, setFilterType] = useState<string>('All');

  const propertyTypes = ['All', ...Array.from(new Set(properties.map(p => p.type)))];

  const filteredProperties = filterType === 'All' 
    ? properties 
    : properties.filter(p => p.type === filterType);

  const handleCardClick = (property: Property) => {
    onSelectProperty(property);
    const viewerElement = document.getElementById('viewer-section');
    if (viewerElement) {
      viewerElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="properties-section" 
      className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F9FAF9] border-t border-gray-200 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9CAF88]/15 border border-[#9CAF88]/30 text-[#2D3436] text-xs font-mono font-medium tracking-widest uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#9CAF88]" />
              Select Exploration
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-widest text-[#2D3436]">
              Curated Residences
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-gray-500 max-w-2xl leading-relaxed">
              Select any perspective below to load its full 3D embedded frame into the full screen viewer above.
            </p>
          </div>

          {/* Property Type Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 bg-white p-1.5 rounded-xl border border-gray-200 shadow-sm">
            {propertyTypes.map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  filterType === type
                    ? 'bg-[#9CAF88] text-white shadow-sm'
                    : 'text-gray-600 hover:text-[#2D3436] hover:bg-gray-100'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProperties.map((property) => {
            const isActive = property.id === activeProperty.id;

            return (
              <div
                key={property.id}
                className={`group relative rounded-xl overflow-hidden transition-all duration-300 flex flex-col justify-between ${
                  isActive
                    ? 'bg-[#9CAF88] text-white shadow-lg border-2 border-[#9CAF88] ring-4 ring-[#9CAF88]/20'
                    : 'bg-white text-[#2D3436] border border-gray-200 shadow-sm hover:border-[#9CAF88]'
                }`}
              >
                {/* Image / Thumbnail Container */}
                <div className="relative h-60 sm:h-64 w-full overflow-hidden bg-gray-900">
                  <img
                    src={property.thumbnailUrl}
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                    <span className="px-3 py-1 rounded-full bg-[#2D3436]/80 backdrop-blur-md text-white text-[11px] font-mono font-medium border border-white/10">
                      ID: {property.frameId}
                    </span>

                    {isActive ? (
                      <span className="px-3 py-1 rounded-full bg-white text-[#2D3436] text-xs font-bold uppercase tracking-wider shadow-lg flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#9CAF88] stroke-[3]" />
                        Active View
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#2D3436] text-xs font-medium shadow-sm">
                        {property.type}
                      </span>
                    )}
                  </div>

                  {/* Bottom Image Overlay Info */}
                  <div className="absolute bottom-4 left-4 right-4 text-white z-10">
                    <div className="flex items-center gap-1.5 text-xs text-gray-200 font-medium mb-1">
                      <MapPin className="w-3.5 h-3.5 text-[#9CAF88]" />
                      <span>{property.address}, {property.city}</span>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <h3 className="text-xl font-bold tracking-wide">
                        {property.title}
                      </h3>
                      <span className="font-mono text-base font-semibold text-[#9CAF88]">
                        {property.price}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${
                      isActive ? 'opacity-80 text-white' : 'text-[#9CAF88]'
                    }`}>
                      {property.tagline}
                    </p>
                    <p className={`text-xs leading-relaxed line-clamp-2 mb-6 ${
                      isActive ? 'opacity-90 text-white' : 'text-gray-500'
                    }`}>
                      {property.description}
                    </p>

                    {/* Specs Grid */}
                    <div className={`grid grid-cols-3 gap-3 p-3 rounded-lg text-xs font-medium mb-6 ${
                      isActive 
                        ? 'bg-black/10 border border-white/20 text-white' 
                        : 'bg-[#F9FAF9] border border-gray-200 text-[#2D3436]'
                    }`}>
                      <div className="flex items-center gap-2">
                        <Bed className="w-4 h-4 shrink-0" />
                        <div>
                          <div className={`text-[9px] uppercase font-mono ${isActive ? 'opacity-80' : 'text-gray-400'}`}>Beds</div>
                          <div>{property.beds} Beds</div>
                        </div>
                      </div>
                      <div className={`flex items-center gap-2 border-l pl-3 ${isActive ? 'border-white/20' : 'border-gray-200'}`}>
                        <Bath className="w-4 h-4 shrink-0" />
                        <div>
                          <div className={`text-[9px] uppercase font-mono ${isActive ? 'opacity-80' : 'text-gray-400'}`}>Baths</div>
                          <div>{property.baths} Baths</div>
                        </div>
                      </div>
                      <div className={`flex items-center gap-2 border-l pl-3 ${isActive ? 'border-white/20' : 'border-gray-200'}`}>
                        <Maximize className="w-4 h-4 shrink-0" />
                        <div>
                          <div className={`text-[9px] uppercase font-mono ${isActive ? 'opacity-80' : 'text-gray-400'}`}>Area</div>
                          <div className="truncate">{property.sqft}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className={`flex items-center gap-3 pt-3 border-t ${
                    isActive ? 'border-white/20' : 'border-gray-100'
                  }`}>
                    {/* Primary Load Button */}
                    <button
                      onClick={() => handleCardClick(property)}
                      className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 uppercase tracking-wider ${
                        isActive
                          ? 'bg-white text-[#2D3436] hover:bg-gray-100'
                          : 'bg-[#2D3436] text-white hover:bg-[#384144]'
                      }`}
                      id={`load-frame-btn-${property.frameId}`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{isActive ? 'Active in Viewer ↑' : 'Load into Viewer ↑'}</span>
                    </button>

                    {/* Secondary Details Button */}
                    <button
                      onClick={() => onOpenDetailsModal(property)}
                      className={`p-3 rounded-xl transition-colors border ${
                        isActive 
                          ? 'bg-white/20 hover:bg-white/30 text-white border-white/30' 
                          : 'bg-gray-100 hover:bg-gray-200 text-[#2D3436] border-gray-200'
                      }`}
                      title="View Specifications"
                      id={`details-btn-${property.frameId}`}
                    >
                      <Info className="w-4 h-4" />
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
