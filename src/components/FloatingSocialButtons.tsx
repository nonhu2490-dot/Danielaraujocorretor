import React from 'react';
import { motion } from 'motion/react';
import { useSettings } from '../contexts/SettingsContext';
import { trackEvent } from '../lib/analytics';
import { LUCAS_INSTAGRAM_URL } from '../lib/seedData';
import { MOTION_EASE } from './motion/CinematicMotion';

interface FloatingSocialButtonsProps {
  customMessage?: string;
  propertyCode?: string;
  hideOnMobile?: boolean;
}

export const FloatingSocialButtons: React.FC<FloatingSocialButtonsProps> = ({
  customMessage,
  propertyCode,
  hideOnMobile = false,
}) => {
  const { settings } = useSettings();

  const cleanNumber = (settings.whatsapp || '5599982000708').replace(/\D/g, '');
  const defaultText = propertyCode
    ? `Olá, Lucas Sarmento! Gostaria de informações sobre o imóvel ${propertyCode} anunciado no seu site.`
    : 'Olá, Lucas Sarmento! Gostaria de atendimento sobre imóveis em Imperatriz - MA.';

  const messageText = customMessage || defaultText;
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(messageText)}`;
  const instagramUrl = settings.instagramUrl || LUCAS_INSTAGRAM_URL;

  const handleWhatsappClick = () => {
    trackEvent('whatsapp_click', {
      targetId: propertyCode || 'floating_cta',
      targetTitle: 'Botão Flutuante WhatsApp Lucas Sarmento',
    });
  };

  const handleInstagramClick = () => {
    trackEvent('share', {
      targetId: 'instagram_floating',
      targetTitle: 'Botão Flutuante Instagram Lucas Sarmento',
    });
  };

  return (
    <motion.aside
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.4, ease: MOTION_EASE }}
      aria-label="Canais Oficiais Lucas Sarmento"
      className={`fixed bottom-4 right-3 sm:bottom-6 sm:right-6 z-40 flex-col gap-2.5 sm:gap-3 items-end ${
        hideOnMobile ? 'hidden lg:flex' : 'flex'
      }`}
    >
      <div className="flex items-center group">
        <div className="hidden sm:block mr-3 px-3 py-1.5 rounded-md bg-[#0B1220] text-[#D4AF37] border border-[#1E293B] text-xs font-medium shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
          @lucassarmento_corretor
        </div>
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleInstagramClick}
          className="flex items-center justify-center w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white shadow-xl hover:scale-105 active:scale-95 transition-transform duration-200 focus:outline-none"
          aria-label="Instagram Oficial @lucassarmento_corretor"
          title="Seguir @lucassarmento_corretor no Instagram"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
        </a>
      </div>

      <div className="flex items-center group">
        <div className="hidden sm:block mr-3 px-3 py-1.5 rounded-md bg-white text-[#0B1220] border border-slate-200 text-xs font-medium shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
          WhatsApp (99) 98200-0708
        </div>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleWhatsappClick}
          className="flex items-center justify-center w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#25D366] hover:bg-[#20BA59] text-white shadow-xl hover:scale-105 active:scale-95 transition-transform duration-200 focus:outline-none"
          aria-label="WhatsApp Lucas Sarmento"
          title="Falar com Lucas Sarmento no WhatsApp"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M.057 24l1.687-6.163c1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
        </a>
      </div>
    </motion.aside>
  );
};
