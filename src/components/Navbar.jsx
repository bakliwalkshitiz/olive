import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'Solutions', href: '#' },
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Blog', href: '#' },
    { name: 'Restaurants', href: '#' },
    { name: 'Food', href: '#' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#eef0eb]/90 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#253612] flex items-center justify-center">
            <span className="text-white font-black text-sm">O</span>
          </div>
          <span className="text-xl font-black tracking-tight text-[#253612]">Olive</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7">
          {links.map((link) => (
            <a key={link.name} href={link.href}
              className="text-sm font-semibold text-[#253612]/70 hover:text-[#253612] transition-colors">
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a href="#" className="text-sm font-semibold text-[#253612]/70 hover:text-[#253612] transition-colors">Sign in</a>
          <a href="#"
            className="flex items-center gap-2 px-5 py-2.5 bg-[#253612] text-white text-sm font-bold rounded-full hover:bg-[#386641] transition-colors shadow-sm">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
            Get Olive
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden p-2 text-[#253612]" onClick={() => setIsOpen(!isOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#eef0eb] border-t border-black/5 px-6 py-4 flex flex-col gap-3 shadow-lg">
          {links.map((link) => (
            <a key={link.name} href={link.href}
              className="py-2.5 text-base font-semibold text-[#253612] border-b border-black/5">
              {link.name}
            </a>
          ))}
          <div className="flex flex-col gap-3 mt-2 pt-2">
            <a href="#" className="text-center font-semibold text-[#253612]">Sign in</a>
            <a href="#"
              className="text-center px-5 py-3 bg-[#253612] text-white font-bold rounded-full">
              Get Olive
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
