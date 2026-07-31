import React, { useState } from 'react';
import { Property } from '../types';
import { X, Check, Mail, Phone, User, Send, Sparkles, Building2 } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeProperty: Property;
  properties: Property[];
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  activeProperty,
  properties,
}) => {
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>(activeProperty.id);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('Private 3D Walkthrough');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#182026] border border-[#2C3B43] text-white rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#222E36] text-gray-300 hover:text-white transition-colors"
          id="close-contact-modal-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-cyan-400/20 text-cyan-400 border border-cyan-400/40 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(34,211,238,0.2)]">
              <Check className="w-8 h-8 stroke-[2.5]" />
            </div>
            <h3 className="text-2xl font-bold uppercase tracking-wider text-white">Inquiry Received</h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-sm mx-auto leading-relaxed">
              Thank you, <span className="text-cyan-400 font-semibold">{name || 'Valued Client'}</span>. A Sight Real Estate Private Advisory agent will contact you regarding <span className="text-cyan-400 font-semibold">{properties.find(p => p.id === selectedPropertyId)?.title}</span>.
            </p>
            <div className="pt-4">
              <button
                onClick={resetForm}
                className="bg-cyan-400 hover:bg-cyan-300 text-[#12181B] font-semibold text-xs px-6 py-3 rounded-full transition-all uppercase tracking-wider shadow-[0_0_15px_rgba(34,211,238,0.3)]"
                id="contact-done-btn"
              >
                Return to Viewport
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-400 text-[10px] font-mono font-medium uppercase tracking-widest mb-2">
                <Building2 className="w-3 h-3 text-cyan-400" />
                Client Residential Compounds
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-wider text-white">Compound Advisory</h3>
              <p className="text-xs text-gray-300 mt-1">
                Direct consultation for client residential compound 3D spatial models and development partnerships.
              </p>
            </div>

            {/* Property Selector */}
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-gray-300 mb-1">
                Client Residential Compound
              </label>
              <select
                value={selectedPropertyId}
                onChange={(e) => setSelectedPropertyId(e.target.value)}
                className="w-full bg-[#222E36] border border-[#2C3B43] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                id="contact-property-select"
              >
                {properties.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} — {p.city}
                  </option>
                ))}
              </select>
            </div>

            {/* Inquiry Type */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setInquiryType('Private 3D Walkthrough')}
                className={`py-2 px-3 rounded-full border text-center font-medium transition-colors uppercase tracking-wider text-[10px] ${
                  inquiryType === 'Private 3D Walkthrough'
                    ? 'bg-cyan-400 text-[#12181B] border-cyan-400 font-bold'
                    : 'bg-[#222E36] text-gray-300 border-[#2C3B43] hover:bg-[#2A3942]'
                }`}
              >
                Virtual Walkthrough
              </button>
              <button
                type="button"
                onClick={() => setInquiryType('On-Site Visit Request')}
                className={`py-2 px-3 rounded-full border text-center font-medium transition-colors uppercase tracking-wider text-[10px] ${
                  inquiryType === 'On-Site Visit Request'
                    ? 'bg-cyan-400 text-[#12181B] border-cyan-400 font-bold'
                    : 'bg-[#222E36] text-gray-300 border-[#2C3B43] hover:bg-[#2A3942]'
                }`}
              >
                On-Site Advisory
              </button>
            </div>

            {/* Full Name */}
            <div>
              <label className="block text-xs text-gray-300 mb-1">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Eleanor Vance"
                  className="w-full bg-[#222E36] border border-[#2C3B43] rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                  id="contact-name-input"
                />
              </div>
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-300 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full bg-[#222E36] border border-[#2C3B43] rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                    id="contact-email-input"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-300 mb-1">Phone Number</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-[#222E36] border border-[#2C3B43] rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                    id="contact-phone-input"
                  />
                </div>
              </div>
            </div>

            {/* Custom Notes */}
            <div>
              <label className="block text-xs text-gray-300 mb-1">Message or Specific Requests</label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share any specific questions regarding client residential compound projects..."
                className="w-full bg-[#222E36] border border-[#2C3B43] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                id="contact-message-input"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-cyan-400 hover:bg-cyan-300 text-[#12181B] font-bold text-xs py-3.5 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
              id="submit-inquiry-btn"
            >
              <Send className="w-4 h-4" />
              <span>Submit Compound Inquiry</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
