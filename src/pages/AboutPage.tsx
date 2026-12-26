import React from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { Shield, Award, Users, Instagram, MessageCircle, MapPin, Phone, Clock } from 'lucide-react';
import { DAN_ASSETS, DAN_INSTAGRAM_URL, DAN_WHATSAPP_SHORTLINK } from '../lib/seedData';

interface AboutPageProps {
  navigate: (route: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ navigate }) => {
  const { settings } = useSettings();

  const cleanWhatsapp = (settings.whatsapp || '558596699347').replace(/\D/g, '');
  const directWhatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
    'Olá, Dan Araújo! Conheci seu trabalho pelo site e gostaria de atendimento.'
  )}`;
  const instagramUrl = settings.instagramUrl || DAN_INSTAGRAM_URL;

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-[#0F172A]">
      <section className="bg-[#0B1220] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#1E293B]">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] block">
            Consultor Imobiliário · {settings.creci || 'CRECI-CE 28075'}
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Sobre {settings.brokerName || 'Dan Araújo'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Especialista Avaliador de Imóveis • Alto Padrão • Aprovação de Financiamento Bancário em Fortaleza - CE.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <div className="bg-white rounded-xl border border-slate-200 p-8 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-10 items-center shadow-sm">
          <div className="md:col-span-5 flex flex-col items-center space-y-4">
            <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden border-4 border-[#C9A227]/60 bg-[#0A1220] shadow-xl">
              <img
                src={settings.avatarUrl || DAN_ASSETS.portraitClean}
                alt={settings.brokerName || 'Dan Araújo — Consultor Imobiliário'}
                referrerPolicy="no-referrer"
                decoding="async"
                className="w-full h-full object-cover object-top block"
              />
            </div>
            <div className="text-center pt-1">
              <span className="text-sm font-bold text-[#0B1220] block">
                {settings.brokerName || 'Dan Araújo'}
              </span>
              <span className="text-xs text-slate-500 block">
                {settings.creci || 'CRECI-CE 28075'} · @danmorei.13
              </span>
              <span className="text-[11px] text-[#9A7A12] font-medium block mt-1 tabular-nums">
                27 posts · 188 seguidores · 1.854 seguindo
              </span>
              <span className="text-[11px] text-slate-500 block mt-0.5">
                CEO @escudodigit · @moreira_freitas.imoveis
              </span>
            </div>
          </div>

          <div className="md:col-span-7 space-y-5">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0B1220]">
              Imóveis exclusivos de alto padrão em Fortaleza - CE
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{settings.bio}</p>
            <p className="text-sm text-slate-600 leading-relaxed">{settings.aboutExperience}</p>

            <div className="pt-2 space-y-2 text-xs text-slate-600 border-t border-slate-100">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C9A227] shrink-0 mt-0.5" />
                <span>{settings.address || 'Fortaleza - CE (Meireles, Beira-Mar, Aldeota, Luciano Cavalcante, Eusébio, Cocó e Parquelândia)'}</span>
              </p>
              <p className="flex items-center gap-2 tabular-nums">
                <Phone className="w-4 h-4 text-[#C9A227] shrink-0" />
                <a href={DAN_WHATSAPP_SHORTLINK} target="_blank" rel="noopener noreferrer" className="hover:text-[#9A7A12]">
                  (85) 9669-9347
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C9A227] shrink-0" />
                <span>Aberta 24 horas · Responde rapidamente</span>
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#C9A227] hover:bg-[#D4AF37] text-[#0B1220] text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Falar no WhatsApp</span>
              </a>

              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#F8F9FB] border border-slate-300 text-[#0B1220] text-xs font-semibold hover:bg-slate-100 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>@danmorei.13</span>
              </a>

              <button
                onClick={() => navigate('/imoveis')}
                className="px-4 py-2.5 text-xs font-semibold text-[#0B1220] hover:text-[#9A7A12] transition-colors"
              >
                Ver imóveis →
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-2.5">
            <Shield className="w-6 h-6 text-[#C9A227]" />
            <h3 className="font-editorial text-lg font-bold text-[#0B1220]">Avaliação Especializada</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Especialista Avaliador de Imóveis em Fortaleza - CE com análise técnica e segurança jurídica.
            </p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-2.5">
            <Award className="w-6 h-6 text-[#C9A227]" />
            <h3 className="font-editorial text-lg font-bold text-[#0B1220]">Financiamento Bancário</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Cuidamos de todo o processo para aprovação do seu financiamento bancário com rapidez.
            </p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-2.5">
            <Users className="w-6 h-6 text-[#C9A227]" />
            <h3 className="font-editorial text-lg font-bold text-[#0B1220]">Atendimento 24 Horas</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Fale diretamente com Dan Araújo ({settings.creci || 'CRECI-CE 28075'}) pelo WhatsApp ou Instagram.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
