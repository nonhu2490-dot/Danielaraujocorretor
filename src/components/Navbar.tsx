import React, { useState, useEffect } from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { MessageCircle, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LUCAS_ASSETS } from '../lib/seedData';
import { MOTION_EASE } from './motion/CinematicMotion';

interface NavbarProps {
  currentRoute: string;
  navigate: (route: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, navigate }) => {
  const { settings } = useSettings();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Início', route: '/' },
    { label: 'Imóveis', route: '/imoveis' },
    { label: 'Lançamentos', route: '/lancamentos' },
    { label: 'Sobre', route: '/sobre' },
    { label: 'Contato', route: '/contato' },
  ];

  const cleanWhatsapp = (settings.whatsapp || '5599982000708').replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
    'Olá, Lucas! Acessei o seu site e gostaria de atendimento.'
  )}`;

  return (
    <header
      className={`sticky top-0 z-40 w-full h-[72px] flex items-center transition-all duration-300 ${
        scrolled
          ? 'bg-[#060B15]/92 backdrop-blur-xl border-b border-[#C9A227]/25 shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
          : 'bg-[#060B15] border-b border-[#1E293B]/70'
      }`}
    >
      <div className="max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2.5 sm:gap-4 lg:gap-8 min-w-0">
        {/* Zone 1: Large legible transparent official logo + name beside it without increasing 72px menu height */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 sm:gap-3.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] rounded-md min-w-0 shrink transition-opacity hover:opacity-90 py-0"
          aria-label={settings.commercialName || 'Lucas Sarmento'}
        >
          <img
            src={settings.logoUrl || LUCAS_ASSETS.logo}
            alt="Logo oficial Lucas Sarmento"
            referrerPolicy="no-referrer"
            onError={(e) => {
              const target = e.currentTarget;
              if (target.dataset.fallbackApplied) return;
              target.dataset.fallbackApplied = '1';
              target.src = LUCAS_ASSETS.logo;
            }}
            className="h-[48px] min-[390px]:h-[56px] sm:h-[64px] w-auto object-contain bg-transparent shrink-0"
          />
          <span className="font-editorial text-sm min-[390px]:text-base sm:text-lg lg:text-xl font-bold text-white tracking-tight whitespace-nowrap truncate">
            {settings.commercialName || 'Lucas Sarmento'}
          </span>
        </button>

        {/* Zone 2: Single-line navigation links with cinematic sliding underline */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => {
            const isActive = currentRoute === link.route;
            return (
              <button
                key={link.route}
                onClick={() => navigate(link.route)}
                className={`relative px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#EBD27B]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.35, ease: MOTION_EASE }}
                    className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-gradient-to-r from-[#C9A227] via-[#F1DC92] to-[#C9A227]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary brushed-gold CTA with sweeping shimmer */}
        <div className="hidden sm:flex items-center shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-shimmer inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wider font-bold text-[#0B1220] bg-gradient-to-r from-[#C9A227] via-[#DFC05B] to-[#C9A227] rounded-md transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_22px_-4px_rgba(201,162,39,0.55)] whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-slate-200 hover:text-white p-2 rounded-md border border-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
          aria-label="Abrir menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5 text-[#D4AF37]" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: MOTION_EASE }}
            className="md:hidden absolute top-[72px] left-0 right-0 bg-[#0B1220]/98 backdrop-blur-lg border-b border-[#1E293B] px-4 pt-3 pb-5 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.route}
                  onClick={() => {
                    navigate(link.route);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    currentRoute === link.route
                      ? 'bg-[#111B2E] text-[#D4AF37]'
                      : 'text-slate-200 hover:bg-[#111B2E]'
                  }`}
                >
                  {link.label}
                </button>
              ))}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 bg-[#C9A227] hover:bg-[#D4AF37] text-[#0B1220] font-bold py-3 rounded-md text-xs uppercase tracking-wider transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Falar no WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
