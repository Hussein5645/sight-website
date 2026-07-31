import React from 'react';
import { Property } from '../types';
import { 
  X, 
  MapPin, 
  Bed, 
  Bath, 
  Maximize, 
  CheckCircle2, 
  Play, 
  Building2, 
  Calendar, 
  FileText,
  ArrowUpRight
} from 'lucide-react';

interface PropertyDetailsModalProps {
  property: Property | null;
  onClose: () => void;
  onSelectProperty: (property: Property) => void;
  onOpenContactModal: () => void;
}

export const PropertyDetailsModal: React.FC<PropertyDetailsModalProps> = ({
  property,
  onClose,
  onSelectProperty,
  onOpenContactModal,
}) => {
  if (!property) return null;

  const handleLaunchInViewer = () => {
    onSelectProperty(property);
    onClose();
    const viewerElement = document.getElementById('viewer-section');
    if (viewerElement) {
      viewerElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-[#2D3436] border border-[#3D4548] text-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header Banner */}
        <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-[#1E2325]">
          <img
            src={property.thumbnailUrl}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2D3436] via-[#2D3436]/40 to-transparent" />
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-[#2D3436]/80 hover:bg-[#2D3436] text-gray-300 hover:text-white transition-colors border border-white/10"
            id="close-details-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6">
            <span className="px-3 py-1 rounded-full bg-[#9CAF88] text-white text-[10px] font-mono font-semibold uppercase tracking-widest">
              ID: {property.frameId}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-wider text-white mt-1">
              {property.title}
            </h2>
            <div className="flex items-center gap-2 text-xs text-gray-300 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-[#9CAF88]" />
              <span>{property.address}, {property.city}</span>
            </div>
          </div>
        </div>

        {/* Scrollable Modal Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm">
          
          {/* Price & Primary Specs */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#384144] border border-[#4F5B5F]">
            <div>
              <div className="text-[10px] font-mono text-[#9CAF88] uppercase tracking-widest">List Price</div>
              <div className="text-2xl font-bold font-mono text-white">{property.price}</div>
            </div>

            <div className="flex items-center gap-4 text-xs text-gray-200">
              <div className="flex items-center gap-1.5">
                <Bed className="w-4 h-4 text-[#9CAF88]" />
                <span>{property.beds} Beds</span>
              </div>
              <div className="w-px h-4 bg-[#4F5B5F]" />
              <div className="flex items-center gap-1.5">
                <Bath className="w-4 h-4 text-[#9CAF88]" />
                <span>{property.baths} Baths</span>
              </div>
              <div className="w-px h-4 bg-[#4F5B5F]" />
              <div className="flex items-center gap-1.5">
                <Maximize className="w-4 h-4 text-[#9CAF88]" />
                <span>{property.sqft}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-base font-bold uppercase tracking-wider text-white mb-2">Architectural Description</h3>
            <p className="text-gray-300 leading-relaxed text-xs sm:text-sm">
              {property.description}
            </p>
          </div>

          {/* Key Features List */}
          <div>
            <h3 className="text-base font-bold uppercase tracking-wider text-white mb-3">Key Highlights</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {property.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-300 bg-[#384144] p-2.5 rounded-lg border border-[#4F5B5F]">
                  <CheckCircle2 className="w-4 h-4 text-[#9CAF88] shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Provenance & Architecture Info */}
          <div className="grid grid-cols-2 gap-4 text-xs p-4 rounded-xl bg-[#252A2C] border border-[#3D4548]">
            <div>
              <div className="text-gray-400 text-[10px] uppercase font-mono">Lead Architect / Studio</div>
              <div className="font-medium text-gray-200 mt-0.5">{property.architect}</div>
            </div>
            <div>
              <div className="text-gray-400 text-[10px] uppercase font-mono">Year Completed</div>
              <div className="font-medium text-gray-200 mt-0.5">{property.yearBuilt}</div>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#252A2C] border-t border-[#3D4548] flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={() => {
              onClose();
              onOpenContactModal();
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#384144] hover:bg-[#434E51] border border-[#4F5B5F] text-gray-200 text-xs font-medium transition-colors uppercase tracking-wider"
          >
            Inquire Listing
          </button>

          <button
            onClick={handleLaunchInViewer}
            className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#9CAF88] hover:bg-[#8A9C77] text-white text-xs font-medium shadow-lg transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
            id="modal-launch-tour-btn"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Launch 3D Tour in Viewer ↑</span>
          </button>
        </div>

      </div>
    </div>
  );
};
