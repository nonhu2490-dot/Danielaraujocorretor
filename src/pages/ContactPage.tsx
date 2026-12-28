import React, { useState } from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { MapPin, MessageCircle, Instagram, Send, CheckCircle2, ShieldCheck, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';
import { trackEvent } from '../lib/analytics';
import { LUCAS_INSTAGRAM_URL, LUCAS_BIO_LINK } from '../lib/seedData';
import { CinematicReveal, EditorialTextReveal } from '../components/motion/CinematicMotion';

export const ContactPage: React.FC = () => {
  const { settings, submitLead } = useSettings();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const cleanWhatsapp = (settings.whatsapp || '5599982000708').replace(/\D/g, '');
  const directWhatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
    'Olá, Lucas Sarmento! Entrei em contato pela página Fale Conosco do seu site.'
  )}`;
  const instagramUrl = settings.instagramUrl || LUCAS_INSTAGRAM_URL;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    setIsSubmitting(true);
    try {
      await submitLead({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        interestType: 'informacao',
        message: message.trim(),
        origin: 'Página de Contato Oficial',
        pageUrl: window.location.href,
      });

      trackEvent('lead_submit', { targetTitle: 'Formulário Contato Lucas Sarmento' });

      confetti({
        particleCount: 60,
        spread: 55,
        origin: { y: 0.6 },
        colors: ['#0B1220', '#C9A227', '#25D366'],
      });

      setIsSuccess(true);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#0B1220] overflow-x-clip">
      <section className="relative film-grain bg-[#060B15] bg-architectural-grid text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#1E293B] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[260px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,162,39,0.16),transparent_68%)]"
        />
        <div className="max-w-3xl mx-auto text-center space-y-3 relative z-10">
          <span className="text-[#D4AF37] text-xs uppercase tracking-[0.2em] font-semibold block">
            Lucas Sarmento · {settings.creci || 'CRECI-MA 8.354'}
          </span>
          <EditorialTextReveal
            as="h1"
            immediate
            text="Entre em Contato"
            className="font-editorial text-3xl sm:text-5xl font-bold text-white tracking-tight"
          />
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Aluguel • Venda • Compra • Administração em Imperatriz - MA. Fala com o seu &quot;Corretor&quot;.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <CinematicReveal x={-16} y={0} className="lg:col-span-5 space-y-4">
            <div className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 space-y-4 shadow-sm">
              <h3 className="font-editorial text-xl font-bold text-[#0B1220]">
                Canais Oficiais
              </h3>

              <div className="space-y-3 text-sm text-slate-700">
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-lg bg-[#0B1220] text-white hover:bg-[#111B2E] transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <div className="tabular-nums">
                    <div className="text-[11px] text-[#D4AF37] uppercase tracking-wider font-semibold">WhatsApp Direto</div>
                    <div className="text-sm font-semibold">(99) 98200-0708</div>
                  </div>
                </a>

                <a
                  href={LUCAS_BIO_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-lg bg-[#F8F9FB] border border-slate-200 hover:border-[#C9A227] transition-colors"
                >
                  <ExternalLink className="w-5 h-5 text-[#C9A227] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] text-slate-500 uppercase tracking-wider">Link Rápido</div>
                    <div className="text-xs font-medium text-[#0B1220] truncate">bit.ly/Lucassarmentocorretor</div>
                  </div>
                </a>

                <div className="flex items-start gap-3 p-3.5 rounded-lg bg-[#F8F9FB] border border-slate-200">
                  <MapPin className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] text-slate-500 uppercase tracking-wider">Região de Atuação</div>
                    <div className="text-xs font-medium text-[#0B1220] leading-relaxed">
                      Imperatriz - MA (EcoPark 3, Três Poderes, Parque das Mansões e Jardim Tropical)
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3.5 rounded-lg bg-[#F8F9FB] border border-slate-200">
                  <ShieldCheck className="w-5 h-5 text-[#C9A227] shrink-0" />
                  <div>
                    <div className="text-[11px] text-slate-500 uppercase tracking-wider">Registro Profissional</div>
                    <div className="text-xs font-medium text-[#0B1220]">Lucas Sarmento · {settings.creci || 'CRECI-MA 8.354'}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
              <span>Instagram oficial</span>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0B1220] hover:text-[#9A7A12] font-semibold flex items-center gap-1.5"
              >
                <Instagram className="w-4 h-4 text-[#C9A227]" />
                <span>@lucassarmento_corretor</span>
              </a>
            </div>
          </CinematicReveal>

          <CinematicReveal delay={0.08} className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5 sm:p-8 shadow-sm">
            <h3 className="font-editorial text-2xl font-bold text-[#0B1220] mb-2">
              Envie sua Mensagem
            </h3>
            <p className="text-xs text-slate-600 mb-6">
              Conte o imóvel desejado, bairro em Imperatriz ou se busca aluguel, venda, compra ou administração.
            </p>

            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-600 font-semibold mb-1">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Seu nome completo"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#F8F9FB] border border-slate-300 text-base sm:text-sm text-[#0F172A] outline-none focus:border-[#0B1220]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-600 font-semibold mb-1">
                      WhatsApp ou Telefone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(99) 99000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#F8F9FB] border border-slate-300 text-base sm:text-sm text-[#0F172A] outline-none focus:border-[#0B1220]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-600 font-semibold mb-1">
                      E-mail (opcional)
                    </label>
                    <input
                      type="email"
                      placeholder="voce@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#F8F9FB] border border-slate-300 text-base sm:text-sm text-[#0F172A] outline-none focus:border-[#0B1220]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-600 font-semibold mb-1">
                    Como posso ajudar?
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Ex: Procuro casa no EcoPark 3 ou apartamento mobiliado no Três Poderes..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#F8F9FB] border border-slate-300 text-base sm:text-sm text-[#0F172A] outline-none focus:border-[#0B1220] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-gold-shimmer w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#C9A227] via-[#DFC05B] to-[#C9A227] text-[#0B1220] font-bold py-3.5 rounded-md text-xs uppercase tracking-wider transition-all hover:shadow-[0_8px_24px_-6px_rgba(201,162,39,0.5)] disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}</span>
                </button>
              </form>
            ) : (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                <h4 className="font-editorial text-2xl font-bold text-[#0B1220]">
                  Mensagem Enviada
                </h4>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Obrigado pelo contato. Lucas Sarmento ({settings.creci || 'CRECI-MA 8.354'}) retornará rapidamente pelo WhatsApp informado.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="px-5 py-2 rounded-md bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700"
                >
                  Enviar nova mensagem
                </button>
              </div>
            )}
          </CinematicReveal>
        </div>
      </div>
    </div>
  );
};
