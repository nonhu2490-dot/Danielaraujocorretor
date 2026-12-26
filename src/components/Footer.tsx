import React from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { Instagram, Phone, MapPin, Shield, Clock } from 'lucide-react';
import { DAN_ASSETS, DAN_INSTAGRAM_URL } from '../lib/seedData';

interface FooterProps {
  navigate: (route: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  const { settings } = useSettings();

  const cleanWhatsapp = (settings.whatsapp || '558596699347').replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${cleanWhatsapp}`;
  const instagramUrl = settings.instagramUrl || DAN_INSTAGRAM_URL;

  const go = (route: string) => {
    navigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070D19] border-t border-[#1E293B] text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center">
              <img
                src={settings.logoUrl || DAN_ASSETS.logo}
                alt={settings.commercialName || 'Dan Araújo'}
                referrerPolicy="no-referrer"
                className="h-14 w-auto object-contain bg-transparent"
              />
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              {settings.bio ||
                'Especialista avaliador e corretor de imóveis de alto padrão em Fortaleza - CE. Imóveis exclusivos e aprovação de financiamento bancário.'}
            </p>
            <p className="flex items-center gap-2 text-xs text-[#D4AF37] font-medium">
              <Shield className="w-3.5 h-3.5 shrink-0" />
              <span>{settings.creci || 'CRECI-CE 28075'} · Fortaleza - CE</span>
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4 border-b border-[#1E293B] pb-2">
              Navegação
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => go('/')} className="text-slate-400 hover:text-[#D4AF37] transition-colors">
                  Página Inicial
                </button>
              </li>
              <li>
                <button onClick={() => go('/imoveis')} className="text-slate-400 hover:text-[#D4AF37] transition-colors">
                  Catálogo de Imóveis
                </button>
              </li>
              <li>
                <button onClick={() => go('/lancamentos')} className="text-slate-400 hover:text-[#D4AF37] transition-colors">
                  Lançamentos
                </button>
              </li>
              <li>
                <button onClick={() => go('/sobre')} className="text-slate-400 hover:text-[#D4AF37] transition-colors">
                  Sobre Dan Araújo
                </button>
              </li>
              <li>
                <button onClick={() => go('/contato')} className="text-slate-400 hover:text-[#D4AF37] transition-colors">
                  Fale Conosco
                </button>
              </li>
            </ul>
          </div>

          {/* Typologies */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4 border-b border-[#1E293B] pb-2">
              Categorias
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => go('/imoveis?tipo=apartamento')} className="text-slate-400 hover:text-[#D4AF37] transition-colors">
                  Apartamentos Vista Mar
                </button>
              </li>
              <li>
                <button onClick={() => go('/imoveis?tipo=casa')} className="text-slate-400 hover:text-[#D4AF37] transition-colors">
                  Casas de Alto Padrão
                </button>
              </li>
              <li>
                <button onClick={() => go('/imoveis?finalidade=lancamento')} className="text-slate-400 hover:text-[#D4AF37] transition-colors">
                  Breves Lançamentos
                </button>
              </li>
              <li>
                <button onClick={() => go('/imoveis?finalidade=venda')} className="text-slate-400 hover:text-[#D4AF37] transition-colors">
                  Venda Exclusiva
                </button>
              </li>
              <li>
                <button onClick={() => go('/contato')} className="text-slate-400 hover:text-[#D4AF37] transition-colors">
                  Financiamento Bancário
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
                +55 85 9669-9347
              </a>
            </p>
            <p className="flex items-center gap-2.5 text-sm text-slate-300">
              <Clock className="w-4 h-4 text-[#C9A227] shrink-0" />
              <span className="text-xs text-slate-400">Aberta 24 horas · Responde rapidamente</span>
            </p>
            <p className="flex items-start gap-2.5 text-sm text-slate-300">
              <MapPin className="w-4 h-4 text-[#C9A227] shrink-0 mt-0.5" />
              <span className="text-xs leading-relaxed text-slate-400">
                {settings.address || 'Fortaleza - CE (Meireles, Beira-Mar, Aldeota, Luciano Cavalcante e Eusébio)'}
              </span>
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-md bg-[#111B2E] border border-[#1E293B] hover:border-[#C9A227] hover:text-[#D4AF37] text-slate-300 flex items-center justify-center transition-colors"
                aria-label="Instagram @danmorei.13"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-md bg-[#111B2E] border border-[#1E293B] hover:border-[#25D366] hover:text-[#25D366] text-slate-300 flex items-center justify-center transition-colors"
                aria-label="WhatsApp Dan Araújo"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#1E293B] pt-8 flex flex-col items-center justify-center gap-3 text-xs text-slate-500">
          <p className="text-center">
            &copy; {new Date().getFullYear()} {settings.commercialName || 'Dan Araújo'} — Consultor Imobiliário ({settings.creci || 'CRECI-CE 28075'}). Todos os direitos reservados.
            <span className="block mt-1 text-[11px] text-slate-500">
              @danmorei.13 · @moreira_freitas.imoveis · CEO @escudodigit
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
