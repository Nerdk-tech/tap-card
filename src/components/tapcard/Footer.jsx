import React from "react";
import { MapPin, Mail, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] pt-20 pb-8 px-6" id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16 mb-14">
          {/* Address */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <MapPin size={16} className="text-[#c63b2c] flex-shrink-0" />
              <span className="text-[#c63b2c]/80 text-[11px] tracking-[0.25em] uppercase font-semibold">Address</span>
            </div>
            <p className="text-gray-300 text-sm md:text-base font-heading font-medium leading-relaxed">
              Jalan Jalil Perkasa 3, Bukit Jalil, 57000 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur
            </p>
          </div>

          {/* Email */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <Mail size={16} className="text-[#c63b2c] flex-shrink-0" />
              <span className="text-[#c63b2c]/80 text-[11px] tracking-[0.25em] uppercase font-semibold">Email</span>
            </div>
            <a
              href="mailto:tapcard@access.com"
              className="text-gray-300 text-sm md:text-base font-heading font-medium hover:text-[#c63b2c] transition-colors duration-300"
            >
              tapcard@access.com
            </a>
          </div>

          {/* WhatsApp */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <MessageCircle size={16} className="text-[#c63b2c] flex-shrink-0" />
              <span className="text-[#c63b2c]/80 text-[11px] tracking-[0.25em] uppercase font-semibold">WhatsApp</span>
            </div>
            <a
              href="https://wa.me/60176320107"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 text-sm md:text-base font-heading font-medium hover:text-[#c63b2c] transition-colors duration-300"
            >
              +60 17 6320107
            </a>
          </div>
        </div>

        <div className="h-px bg-white/8 mb-6" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Italic tapcard® branding */}
          <span className="font-display text-lg font-bold italic">
            <span className="text-[#c63b2c]">tap</span>
            <span className="text-white">card</span>
            <sup className="text-white text-[11px] font-normal -top-1 ml-0.5">®</sup>
          </span>
          <p className="text-gray-500 text-xs font-body">
            © 2021 tapcard. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}