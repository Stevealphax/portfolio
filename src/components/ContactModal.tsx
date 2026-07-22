"use client";

import { useState } from "react";
import { X, Send, MapPin, Mail, CheckCircle } from "lucide-react";
import { LinkedInIcon, InstagramIcon } from "@/components/BrandIcons";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "E-commerce Store",
    message: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#faf8f5] max-w-xl w-full rounded-2xl border border-[#e5e2d8] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-6 bg-white border-b border-[#e5e2d8] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#b45309]">
              Direct Inquiry
            </span>
            <h3 className="font-serif text-2xl text-[#18181b] font-normal">
              Contact Abdelouafi Abajy
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#71717a] hover:text-[#18181b] hover:bg-[#f4f2ec]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto animate-bounce" />
              <h4 className="font-serif text-2xl text-[#18181b]">
                Thank You for Reaching Out!
              </h4>
              <p className="text-xs text-[#52525b] max-w-sm mx-auto">
                Your message has been received. Abdelouafi will get back to you shortly at {formData.email || "your email"}.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="text-xs font-semibold uppercase tracking-wider bg-[#18181b] text-white px-6 py-2.5 rounded-full"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#3f3f46] mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Mansouri"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#e5e2d8] rounded-lg focus:outline-none focus:border-[#18181b]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#3f3f46] mb-1">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#e5e2d8] rounded-lg focus:outline-none focus:border-[#18181b]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#3f3f46] mb-1">
                  Project Type
                </label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#e5e2d8] rounded-lg focus:outline-none focus:border-[#18181b]"
                >
                  <option value="E-commerce Store">Shopify Store Launch / Optimization</option>
                  <option value="Paid Marketing">Meta & TikTok Ad Campaigns</option>
                  <option value="Graphic Design">Graphic Design & Branding Suite</option>
                  <option value="Print on Demand">Print on Demand Strategy</option>
                  <option value="General Inquiry">General Business Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#3f3f46] mb-1">
                  Message Details
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your goals, requirements, or timeframe..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#e5e2d8] rounded-lg focus:outline-none focus:border-[#18181b] resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-[#71717a]">
                  <MapPin className="w-3.5 h-3.5 text-[#b45309]" />
                  <span>Tangier, Morocco</span>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider bg-[#18181b] text-white px-6 py-2.5 rounded-full hover:bg-[#3f3f46] transition-colors"
                >
                  Send Message
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}

          {/* Quick Contact Links */}
          <div className="pt-4 border-t border-[#e5e2d8] grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
            <a
              href="mailto:abdeloiafi@gmail.com"
              className="p-2.5 rounded-lg bg-white border border-[#e5e2d8] hover:border-[#18181b] transition-colors flex items-center justify-center gap-1.5 text-xs text-[#18181b]"
            >
              <Mail className="w-3.5 h-3.5 text-[#b45309]" />
              <span className="truncate">Email Me</span>
            </a>

            <a
              href="https://linkedin.com/in/abdelouafi-abajy"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-[#ffffff] border border-[#e5e2d8] hover:border-[#18181b] transition-colors flex items-center justify-center gap-1.5 text-xs text-[#18181b]"
            >
              <LinkedInIcon className="w-3.5 h-3.5 text-[#0077b5]" />
              <span>LinkedIn</span>
            </a>

            <a
              href="https://Instagram.com/abajyofficiel"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-[#ffffff] border border-[#e5e2d8] hover:border-[#18181b] transition-colors flex items-center justify-center gap-1.5 text-xs text-[#18181b]"
            >
              <InstagramIcon className="w-3.5 h-3.5 text-[#e4405f]" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
