import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu as MenuIcon, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOrderClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, onOrderClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#D4A373]/30 py-3 text-[#2B170E] shadow-md'
          : 'bg-black/15 backdrop-blur-[2px] border-b border-white/10 py-4 text-[#FAF6F0]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8">
          {/* Zone 1: Brand title, single element */}
          <a
            href="#"
            className={`font-serif text-2xl sm:text-3xl tracking-tight transition-colors whitespace-nowrap shrink-0 drop-shadow-sm ${
              isScrolled
                ? 'text-[#1B0D07] hover:text-[#C59B27]'
                : 'text-[#FAF6F0] hover:text-[#F3D082]'
            }`}
          >
            Crème & Crumb
          </a>

          {/* Zone 2: Concise single-line text nav links */}
          <nav
            className={`hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium tracking-wide ${
              isScrolled ? 'text-[#2B170E]/85' : 'text-[#FAF6F0]/95'
            }`}
          >
            <button
              onClick={() => scrollToSection('menu')}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer drop-shadow-sm ${
                isScrolled ? 'hover:text-[#C59B27]' : 'hover:text-[#F3D082]'
              }`}
            >
              Menu
            </button>
            <button
              onClick={() => scrollToSection('atelier-3d')}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer drop-shadow-sm ${
                isScrolled ? 'hover:text-[#C59B27]' : 'hover:text-[#F3D082]'
              }`}
            >
              3D Atelier
            </button>
            <button
              onClick={() => scrollToSection('sourcing-map')}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer drop-shadow-sm ${
                isScrolled ? 'hover:text-[#C59B27]' : 'hover:text-[#F3D082]'
              }`}
            >
              Farm Terroirs
            </button>
            <button
              onClick={() => scrollToSection('music-studio')}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer drop-shadow-sm ${
                isScrolled ? 'hover:text-[#C59B27]' : 'hover:text-[#F3D082]'
              }`}
            >
              Music Studio
            </button>
            <button
              onClick={() => scrollToSection('craft')}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer drop-shadow-sm ${
                isScrolled ? 'hover:text-[#C59B27]' : 'hover:text-[#F3D082]'
              }`}
            >
              Our Craft
            </button>
            <button
              onClick={() => scrollToSection('visit')}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer drop-shadow-sm ${
                isScrolled ? 'hover:text-[#C59B27]' : 'hover:text-[#F3D082]'
              }`}
            >
              Visit Us
            </button>
          </nav>

          {/* Zone 3: Primary action & cart */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenCart}
              aria-label={`Shopping bag with ${cartCount} items`}
              className={`relative p-2.5 transition-colors rounded-full ${
                isScrolled
                  ? 'text-[#2B170E] hover:text-[#C59B27] hover:bg-[#2B170E]/5'
                  : 'text-[#FAF6F0] hover:text-[#F3D082] hover:bg-white/15'
              }`}
            >
              <ShoppingBag className="w-5 h-5 drop-shadow-sm" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C59B27] text-[#1B0D07] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={onOrderClick}
              className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wider uppercase rounded-sm transition-all duration-200 shadow-md whitespace-nowrap shrink-0 cursor-pointer ${
                isScrolled
                  ? 'text-[#1B0D07] bg-[#C59B27] hover:bg-[#D4A373]'
                  : 'text-[#1B0D07] bg-[#FAF6F0] hover:bg-[#F3D082]'
              }`}
            >
              Order Now
            </button>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className={`md:hidden p-2 transition-colors ${
                isScrolled ? 'text-[#2B170E]' : 'text-[#FAF6F0]'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drop-down nav in warm cream */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF6F0] border-b border-[#D4A373]/30 px-6 py-6 space-y-4 shadow-xl text-[#2B170E]">
          <button
            onClick={() => scrollToSection('menu')}
            className="block w-full text-left text-lg font-serif text-[#1B0D07] hover:text-[#C59B27]"
          >
            Artisan Menu
          </button>
          <button
            onClick={() => scrollToSection('atelier-3d')}
            className="block w-full text-left text-lg font-serif text-[#1B0D07] hover:text-[#C59B27]"
          >
            3D Cake Atelier
          </button>
          <button
            onClick={() => scrollToSection('sourcing-map')}
            className="block w-full text-left text-lg font-serif text-[#1B0D07] hover:text-[#C59B27]"
          >
            Farm Terroirs & Sourcing Map
          </button>
          <button
            onClick={() => scrollToSection('music-studio')}
            className="block w-full text-left text-lg font-serif text-[#1B0D07] hover:text-[#C59B27]"
          >
            Ambient Music Studio
          </button>
          <button
            onClick={() => scrollToSection('craft')}
            className="block w-full text-left text-lg font-serif text-[#1B0D07] hover:text-[#C59B27]"
          >
            Our Craft & Heritage
          </button>
          <button
            onClick={() => scrollToSection('schedule')}
            className="block w-full text-left text-lg font-serif text-[#1B0D07] hover:text-[#C59B27]"
          >
            Fresh Oven Schedule
          </button>
          <button
            onClick={() => scrollToSection('visit')}
            className="block w-full text-left text-lg font-serif text-[#1B0D07] hover:text-[#C59B27]"
          >
            Visit Our Bakery & Café
          </button>
          <div className="pt-2 border-t border-[#D4A373]/20">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOrderClick();
              }}
              className="w-full py-3 text-center text-xs font-semibold uppercase tracking-wider bg-[#C59B27] text-[#1B0D07] rounded-sm shadow-sm"
            >
              Order Online for Pickup / Delivery
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
