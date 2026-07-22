"use client";

import { Mail, MapPin } from "lucide-react";
import { LinkedInIcon, InstagramIcon } from "@/components/BrandIcons";

export default function Footer() {
  return (
    <footer className="bg-[#faf8f5] border-t border-[#e5e2d8] py-8 text-[#71717a] text-xs">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left - Copyright */}
        <p className="tracking-wide">
          © {new Date().getFullYear()} Abdelouafi Abajy. All rights reserved.
        </p>

        {/* Center - Location */}
        <div className="flex items-center gap-1.5 font-medium text-[#18181b]">
          <MapPin className="w-3.5 h-3.5 text-[#b45309]" />
          <span>Tangier, Morocco</span>
        </div>

        {/* Right - Social Links */}
        <div className="flex items-center space-x-4">
          <a
            href="https://linkedin.com/in/abdelouafi-abajy"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#18181b] transition-colors inline-flex items-center gap-1"
          >
            <LinkedInIcon className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>
          <span>•</span>
          <a
            href="https://Instagram.com/abajyofficiel"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#18181b] transition-colors inline-flex items-center gap-1"
          >
            <InstagramIcon className="w-3.5 h-3.5" />
            <span>Instagram</span>
          </a>
          <span>•</span>
          <a
            href="mailto:abdeloiafi@gmail.com"
            className="hover:text-[#18181b] transition-colors inline-flex items-center gap-1"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
