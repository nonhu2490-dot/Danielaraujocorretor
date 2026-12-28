import React from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { Instagram, Phone, MapPin, Shield, ExternalLink } from 'lucide-react';
import { LUCAS_ASSETS, LUCAS_INSTAGRAM_URL, LUCAS_BIO_LINK } from '../lib/seedData';
import { CinematicReveal } from './motion/CinematicMotion';

interface FooterProps {
  navigate: (route: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  const { settings } = useSettings();

  const cleanWhatsapp = (settings.whatsapp || '5599982000708').replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${cleanWhatsapp}`;
  const instagramUrl = settings.instagramUrl || LUCAS_INSTAGRAM_URL;

  const go = (route: string) => {
    navigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#060B15] bg-architectural-grid border-t border-[#1E293B] text-slate-300 pt-16 pb-8 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C9A227]/65 to-transparent"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <CinematicReveal y={20}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 min-w-0">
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
                  className="h-16 min-[390px]:h-20 sm:h-24 w-auto object-contain bg-transparent shrink-0"
                />
                <span className="font-editorial text-lg sm:text-xl font-bold text-white tracking-tight truncate">
                  {settings.commercialName || 'Lucas Sarmento'}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-400">
                {settings.bio ||
                  'Corretor de imóveis em Imperatriz - MA. Aluguel • Venda • Compra • Administração. Fala com o seu "Corretor".'}
              </p>
              <p className="flex items-center gap-2 text-xs text-[#D4AF37] font-medium">
                <Shield className="w-3.5 h-3.5 shrink-0" />
                <span>{settings.creci || 'CRECI-MA 8.354'} · Imperatriz - MA</span>
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4 border-b border-[#1E293B] pb-2">
                Navegação
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button onClick={() => go('/')} className="text-slate-400 hover:text-[#D4AF37] transition-colors hairline-glide">
                    Página Inicial
                  </button>
                </li>
                <li>
                  <button onClick={() => go('/imoveis')} className="text-slate-400 hover:text-[#D4AF37] transition-colors hairline-glide">
                    Catálogo de Imóveis
                  </button>
                </li>
                <li>
                  <button onClick={() => go('/lancamentos')} className="text-slate-400 hover:text-[#D4AF37] transition-colors hairline-glide">
                    Empreendimentos
                  </button>
                </li>
                <li>
                  <button onClick={() => go('/sobre')} className="text-slate-400 hover:text-[#D4AF37] transition-colors hairline-glide">
                    Sobre Lucas Sarmento
                  </button>
                </li>
                <li>
                  <button onClick={() => go('/contato')} className="text-slate-400 hover:text-[#D4AF37] transition-colors hairline-glide">
                    Fale Conosco
                  </button>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4 border-b border-[#1E293B] pb-2">
                Serviços
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button onClick={() => go('/imoveis?tipo=casa')} className="text-slate-400 hover:text-[#D4AF37] transition-colors hairline-glide">
                    Casas em Condomínio
                  </button>
                </li>
                <li>
                  <button onClick={() => go('/imoveis?tipo=apartamento')} className="text-slate-400 hover:text-[#D4AF37] transition-colors hairline-glide">
                    Apartamentos Mobiliados
                  </button>
                </li>
                <li>
                  <button onClick={() => go('/imoveis?finalidade=aluguel')} className="text-slate-400 hover:text-[#D4AF37] transition-colors hairline-glide">
                    Aluguel em Imperatriz
                  </button>
                </li>
                <li>
                  <button onClick={() => go('/imoveis?finalidade=venda')} className="text-slate-400 hover:text-[#D4AF37] transition-colors hairline-glide">
                    Compra e Venda
                  </button>
                </li>
                <li>
                  <button onClick={() => go('/contato')} className="text-slate-400 hover:text-[#D4AF37] transition-colors hairline-glide">
                    Administração de Imóveis
                  </button>
                </li>
              </ul>
            </div>

            {/* Verified Contact */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4 border-b border-[#1E293B] pb-2">
                Canais Oficiais
              </h4>
              <p className="flex items-center gap-2.5 text-sm text-slate-300 tabular-nums">
                <Phone className="w-4 h-4 text-[#C9A227] shrink-0" />
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-colors">
                  (99) 98200-0708
                </a>
              </p>
              <p className="flex items-center gap-2.5 text-sm text-slate-300">
                <ExternalLink className="w-4 h-4 text-[#C9A227] shrink-0" />
                <a
                  href={LUCAS_BIO_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-slate-400 hover:text-[#D4AF37] transition-colors truncate"
                >
                  bit.ly/Lucassarmentocorretor
                </a>
              </p>
              <p className="flex items-start gap-2.5 text-sm text-slate-300">
                <MapPin className="w-4 h-4 text-[#C9A227] shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed text-slate-400">
                  {settings.address || 'Imperatriz - MA · EcoPark 3, Três Poderes, Parque das Mansões e Jardim Tropical'}
                </span>
              </p>
              <div className="pt-2 flex items-center gap-3">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-md bg-[#111B2E] border border-[#1E293B] hover:border-[#C9A227] hover:text-[#D4AF37] text-slate-300 flex items-center justify-center transition-colors"
                  aria-label="Instagram @lucassarmento_corretor"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-md bg-[#111B2E] border border-[#1E293B] hover:border-[#25D366] hover:text-[#25D366] text-slate-300 flex items-center justify-center transition-colors"
                  aria-label="WhatsApp Lucas Sarmento"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </CinematicReveal>

        <div className="border-t border-[#1E293B] pt-8 flex flex-col items-center justify-center gap-3 text-xs text-slate-500">
          <p className="text-center">
            &copy; {new Date().getFullYear()} {settings.commercialName || 'Lucas Sarmento'} — Corretor de Imóveis ({settings.creci || 'CRECI-MA 8.354'}). Todos os direitos reservados.
            <span className="block mt-1 text-[11px] text-slate-500">
              @lucassarmento_corretor · Imperatriz - MA · Aluguel • Venda • Compra • Administração
            </span>
          </p>

          <button
            onClick={() => go('/admin')}
            className="text-slate-500 hover:text-[#D4AF37] transition-colors text-[11px] underline underline-offset-4 tracking-wider focus:outline-none"
          >
            Painel Admin
          </button>
        </div>
      </div>
    </footer>
  );
};
