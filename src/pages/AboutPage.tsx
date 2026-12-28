import React from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { Shield, Award, Users, Instagram, MessageCircle, MapPin, Phone, ExternalLink } from 'lucide-react';
import { LUCAS_ASSETS, LUCAS_INSTAGRAM_URL, LUCAS_BIO_LINK } from '../lib/seedData';
import {
  CinematicReveal,
  EditorialTextReveal,
  StaggerGrid,
  StaggerItem,
  SpotlightSurface,
  MagneticCta,
} from '../components/motion/CinematicMotion';

interface AboutPageProps {
  navigate: (route: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ navigate }) => {
  const { settings } = useSettings();

  const cleanWhatsapp = (settings.whatsapp || '5599982000708').replace(/\D/g, '');
  const directWhatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
    'Olá, Lucas Sarmento! Conheci seu trabalho pelo site e gostaria de atendimento.'
  )}`;
  const instagramUrl = settings.instagramUrl || LUCAS_INSTAGRAM_URL;

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#0B1220] overflow-x-clip">
      <section className="relative film-grain bg-[#060B15] bg-architectural-grid text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#1E293B] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[260px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,162,39,0.16),transparent_68%)]"
        />
        <div className="max-w-4xl mx-auto text-center space-y-3 relative z-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] block">
            Corretor de Imóveis · {settings.creci || 'CRECI-MA 8.354'}
          </span>
          <EditorialTextReveal
            as="h1"
            immediate
            text={`Sobre ${settings.brokerName || 'Lucas Sarmento'}`}
            className="font-editorial text-3xl sm:text-5xl font-bold text-white tracking-tight"
          />
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Aluguel • Venda • Compra • Administração em Imperatriz - MA. Fala com o seu &quot;Corretor&quot;.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <CinematicReveal className="bg-white rounded-xl border border-slate-200 p-5 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 items-center shadow-sm">
          <div className="md:col-span-5 flex flex-col items-center space-y-4">
            <div className="relative p-3 sm:p-3.5 max-w-full">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-dashed border-[#C9A227]/45 animate-orbit-slow pointer-events-none"
              />
              <div className="relative w-52 h-52 min-[390px]:w-56 min-[390px]:h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden border border-[#C9A227]/60 bg-[#0A1220] shadow-[0_24px_54px_-14px_rgba(6,11,21,0.38)]">
                <img
                  src={settings.avatarUrl || LUCAS_ASSETS.portraitClean}
                  alt={settings.brokerName || 'Lucas Sarmento — Corretor de Imóveis'}
                  referrerPolicy="no-referrer"
                  decoding="async"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.dataset.fallbackApplied) return;
                    target.dataset.fallbackApplied = '1';
                    target.src = LUCAS_ASSETS.portraitClean;
                  }}
                  className="w-full h-full object-cover object-top block"
                />
              </div>
            </div>
            <div className="text-center pt-1">
              <span className="text-sm font-bold text-[#0B1220] block">
                {settings.brokerName || 'Lucas Sarmento'}
              </span>
              <span className="text-xs text-slate-500 block">
                {settings.creci || 'CRECI-MA 8.354'} · @lucassarmento_corretor
              </span>
              <span className="text-[11px] text-[#9A7A12] font-medium block mt-1 tabular-nums">
                475 posts · 1.710 seguidores · 167 seguindo
              </span>
              <span className="text-[11px] text-slate-500 block mt-0.5">
                Imperatriz - MA
              </span>
            </div>
          </div>

          <div className="md:col-span-7 space-y-5">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0B1220]">
              Fala com o seu &quot;Corretor&quot; em Imperatriz - MA
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{settings.bio}</p>
            <p className="text-sm text-slate-600 leading-relaxed">{settings.aboutExperience}</p>

            <div className="pt-2 space-y-2 text-xs text-slate-600 border-t border-slate-100">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C9A227] shrink-0 mt-0.5" />
                <span>{settings.address || 'Imperatriz - MA · EcoPark 3, Três Poderes, Parque das Mansões e Jardim Tropical'}</span>
              </p>
              <p className="flex items-center gap-2 tabular-nums">
                <Phone className="w-4 h-4 text-[#C9A227] shrink-0" />
                <a href={directWhatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#9A7A12]">
                  (99) 98200-0708
                </a>
              </p>
              <p className="flex items-center gap-2">
                <ExternalLink className="w-4 h-4 text-[#C9A227] shrink-0" />
                <a href={LUCAS_BIO_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-[#9A7A12]">
                  bit.ly/Lucassarmentocorretor
                </a>
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-3 items-center">
              <MagneticCta>
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-shimmer inline-flex items-center gap-2 px-5 py-3 rounded-md bg-gradient-to-r from-[#C9A227] via-[#DFC05B] to-[#C9A227] text-[#0B1220] text-xs font-bold uppercase tracking-wider transition-all hover:shadow-[0_6px_22px_-4px_rgba(201,162,39,0.5)]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Falar no WhatsApp</span>
                </a>
              </MagneticCta>

              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#F8F9FB] border border-slate-300 text-[#0B1220] text-xs font-semibold hover:bg-slate-100 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>@lucassarmento_corretor</span>
              </a>

              <button
                onClick={() => navigate('/imoveis')}
                className="px-4 py-2.5 text-xs font-semibold text-[#0B1220] hover:text-[#9A7A12] transition-colors"
              >
                Ver imóveis →
              </button>
            </div>
          </div>
        </CinematicReveal>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6" stagger={0.08}>
          <StaggerItem>
            <SpotlightSurface className="bg-white rounded-xl border border-slate-200 hover:border-[#C9A227]/65 p-7 space-y-2.5 h-full transition-colors">
              <Shield className="w-6 h-6 text-[#C9A227] relative z-10" />
              <h3 className="font-editorial text-xl font-bold text-[#0B1220] relative z-10">Compra e Venda</h3>
              <p className="text-xs text-slate-600 leading-relaxed relative z-10">
                Curadoria de casas em condomínio fechado, apartamentos mobiliados e oportunidades reais em Imperatriz - MA.
              </p>
            </SpotlightSurface>
          </StaggerItem>
          <StaggerItem>
            <SpotlightSurface className="bg-white rounded-xl border border-slate-200 hover:border-[#C9A227]/65 p-7 space-y-2.5 h-full transition-colors">
              <Award className="w-6 h-6 text-[#C9A227] relative z-10" />
              <h3 className="font-editorial text-xl font-bold text-[#0B1220] relative z-10">Aluguel e Administração</h3>
              <p className="text-xs text-slate-600 leading-relaxed relative z-10">
                Acompanhamento completo na locação e administração de imóveis com segurança e transparência.
              </p>
            </SpotlightSurface>
          </StaggerItem>
          <StaggerItem>
            <SpotlightSurface className="bg-white rounded-xl border border-slate-200 hover:border-[#C9A227]/65 p-7 space-y-2.5 h-full transition-colors">
              <Users className="w-6 h-6 text-[#C9A227] relative z-10" />
              <h3 className="font-editorial text-xl font-bold text-[#0B1220] relative z-10">Atendimento Direto</h3>
              <p className="text-xs text-slate-600 leading-relaxed relative z-10">
                Fale diretamente com Lucas Sarmento ({settings.creci || 'CRECI-MA 8.354'}) pelo WhatsApp ou Instagram.
              </p>
            </SpotlightSurface>
          </StaggerItem>
        </StaggerGrid>
      </div>
    </div>
  );
};
