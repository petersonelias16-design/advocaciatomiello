import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Scale } from 'lucide-react';
import { COMPANY_NAME, NAV_ITEMS, WHATSAPP_LINK } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header 
      className={`fixed w-full z-40 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-sm shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 group">
            <div className={`p-2 rounded border ${scrolled ? 'border-neutral-900 text-neutral-900' : 'border-white text-white'} group-hover:border-gold-500 group-hover:text-gold-500 transition-colors`}>
               <Scale size={24} />
            </div>
            <div className="flex flex-col">
              <span className={`font-heading font-bold text-lg tracking-widest ${scrolled ? 'text-neutral-900' : 'text-white'}`}>
                TOMIELLO & <span className="text-gold-500">SOLDAINI</span>
              </span>
              <span className={`text-[10px] tracking-[0.2em] uppercase ${scrolled ? 'text-neutral-600' : 'text-neutral-300'}`}>
                Advocacia
              </span>
            </div>
          </NavLink>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) => 
                  `text-sm uppercase tracking-wider font-medium hover:text-gold-500 transition-colors ${
                    isActive ? 'text-gold-500' : scrolled ? 'text-neutral-800' : 'text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 text-sm font-medium uppercase tracking-wider border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-white transition-all duration-300"
            >
              Falar Agora
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gold-500 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div 
        className={`md:hidden fixed inset-0 top-[70px] bg-neutral-900/95 backdrop-blur-lg transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <nav className="flex flex-col items-center justify-center h-full space-y-8 p-8">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className="text-xl text-white font-heading font-medium hover:text-gold-500"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <a
            href={WHATSAPP_LINK}
            className="px-8 py-3 bg-gold-600 text-white font-bold uppercase tracking-wider rounded hover:bg-gold-700"
            onClick={() => setIsOpen(false)}
          >
            Agendar Consulta
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;