import React, { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const menuData = [
  {
    label: "Products",
    href: "#products",
    children: ["Cards", "Wristbands", "Labels", "Tags"],
  },
  {
    label: "Industries",
    href: "#industries",
    children: [
      "Hospitality",
      "Event",
      "Transportation",
      "Packing / Warehousing / Logistics",
      "Clothing",
      "Retail / Marketing",
      "Casino",
      "Mining",
    ],
  },
  { label: "About Us", href: "#about" },
  { label: "Blog", href: "#blog" },
];

function Dropdown({ label, children, isOpen, onToggle, onClose, mobile }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!mobile) {
      const handler = (e) => {
        if (ref.current && !ref.current.contains(e.target)) onClose();
      };
      document.addEventListener("mousedown", handler);
      return () => document.removeEventListener("mousedown", handler);
    }
  }, [mobile, onClose]);

  if (mobile) {
    return (
      <div>
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-between py-3 text-sm tracking-wider uppercase text-gray-300 hover:text-white transition-colors font-medium focus:outline-none rounded px-1"
        >
          {label}
          <ChevronDown size={14} className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
        </button>
        {isOpen && (
          <div className="pl-4 pb-2 space-y-1">
            {children.map((child) => (
              <a
                key={child}
                href={`#${child.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                onClick={onClose}
                className="block py-1.5 text-xs tracking-wider text-gray-400 hover:text-white transition-colors font-medium"
              >
                {child}
              </a>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={onToggle}
        className="flex items-center gap-1 text-[13px] tracking-wider uppercase text-gray-300 hover:text-white transition-colors duration-300 font-medium focus:outline-none rounded px-1 py-0.5"
      >
        {label}
        <ChevronDown size={13} className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && (
        <div className="absolute top-full mt-3 left-0 bg-[#1a1a1a] rounded-lg shadow-xl border border-white/10 py-3 min-w-[220px]">
          {children.map((child) => (
            <a
              key={child}
              href={`#${child.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
              onClick={onClose}
              className="block px-5 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors duration-150 font-body"
            >
              {child}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleDropdown = (label) => {
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  const closeAll = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1a1a1a] border-t border-gray-500/20">
      <div className={`transition-all duration-300 ${scrolled ? "shadow-[0_2px_12px_rgba(0,0,0,0.3)]" : ""}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16">
          {/* Logo — small red badge + italic wordmark */}
          <a href="#top" className="flex items-center gap-3">
            <span className="bg-[#c63b2c] text-white font-display font-bold italic text-xs px-2.5 py-1 rounded-md tracking-tight">
              tapcard
            </span>
            <span className="font-display text-lg font-bold italic hidden sm:inline">
              <span className="text-[#c63b2c]">tap</span>
              <span className="text-white">card</span>
              <sup className="text-white text-[10px] font-normal -top-1">®</sup>
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {menuData.map((item) =>
              item.children ? (
                <Dropdown
                  key={item.label}
                  label={item.label}
                  children={item.children}
                  isOpen={openDropdown === item.label}
                  onToggle={() => toggleDropdown(item.label)}
                  onClose={closeAll}
                />
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-[13px] tracking-wider uppercase text-gray-300 hover:text-white transition-colors duration-300 font-medium px-3 py-0.5"
                >
                  {item.label}
                </a>
              )
            )}
            {/* Contact CTA button */}
            <a
              href="#contact"
              className="ml-4 bg-[#c63b2c] text-white font-heading font-bold text-xs tracking-wider uppercase px-4 py-2 rounded-md hover:bg-[#b53228] transition-colors duration-300"
            >
              Contact
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => {
              setMobileOpen(!mobileOpen);
              setOpenDropdown(null);
            }}
            className="md:hidden text-white p-2 focus:outline-none rounded"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-[#1a1a1a] border-t border-white/10 px-6 pb-6 pt-2 max-h-[70vh] overflow-y-auto">
            {menuData.map((item) =>
              item.children ? (
                <Dropdown
                  key={item.label}
                  label={item.label}
                  children={item.children}
                  mobile
                  isOpen={openDropdown === item.label}
                  onToggle={() => toggleDropdown(item.label)}
                  onClose={closeAll}
                />
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeAll}
                  className="block py-3 text-sm tracking-wider uppercase text-gray-300 hover:text-white transition-colors font-medium"
                >
                  {item.label}
                </a>
              )
            )}
            <a
              href="#contact"
              onClick={closeAll}
              className="inline-block mt-3 bg-[#c63b2c] text-white font-heading font-bold text-xs tracking-wider uppercase px-5 py-2.5 rounded-md"
            >
              Contact
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}