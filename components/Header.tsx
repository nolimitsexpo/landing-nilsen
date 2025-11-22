import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Réalisations', href: '#projets' },
    { name: 'Philosophie', href: '#materiaux' },
    { name: 'Témoignages', href: '#temoignages' },
  ];

  // Brand color matching the provided logo (Deep Burgundy/Red)
  const brandColor = '#9F1239'; 
  const logoColor = isScrolled ? brandColor : '#FFFFFF';
  const textColor = isScrolled ? 'text-stone-800' : 'text-white';
  const buttonBaseClass = isScrolled 
    ? 'bg-stone-800 text-white hover:bg-stone-700' 
    : 'bg-white text-stone-900 hover:bg-stone-100';

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled || mobileMenuOpen
          ? 'bg-stone-50/95 backdrop-blur-md shadow-sm py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 z-50 group">
            {/* SVG Logo approximating the 'ni' mark provided */}
            <div className="w-10 h-10 md:w-12 md:h-12 transition-transform duration-300 group-hover:scale-105">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <path 
                        d="M15 35 V85 H35 V55 C35 45 45 45 45 55 V85 H65 V45 C65 25 45 25 35 35 V35 Z" 
                        fill={logoColor} 
                        className="transition-colors duration-300"
                    />
                    <rect 
                        x="70" y="45" width="20" height="40" 
                        fill={logoColor}
                        className="transition-colors duration-300"
                    />
                    <circle 
                        cx="80" cy="25" r="10" 
                        fill={logoColor}
                        className="transition-colors duration-300"
                    />
                </svg>
            </div>
            
            <span className={`font-serif font-bold text-2xl tracking-tight transition-colors duration-300 ${textColor}`}>
            Nilsen
            </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium uppercase tracking-wider hover:text-wood transition-colors ${
                isScrolled ? 'text-stone-600' : 'text-stone-200'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
            <a href="#contact" className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${buttonBaseClass}`}>
                <Phone size={16} />
                <span>05 56 08 01 41</span>
            </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden z-50 p-2"
        >
          {mobileMenuOpen ? (
            <X className="text-stone-800" size={28} />
          ) : (
            <Menu className={isScrolled ? "text-stone-800" : "text-white"} size={28} />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-stone-50 z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl font-serif text-stone-800 hover:text-wood transition-colors"
          >
            {link.name}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setMobileMenuOpen(false)}
          className="mt-8 bg-stone-800 text-white px-8 py-4 rounded-full text-lg font-medium"
        >
          Demander un devis
        </a>
      </div>
    </header>
  );
};