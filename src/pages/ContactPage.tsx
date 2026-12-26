import React, { useState } from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { MapPin, MessageCircle, Clock, Instagram, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { trackEvent } from '../lib/analytics';
import { DAN_INSTAGRAM_URL, DAN_WHATSAPP_SHORTLINK } from '../lib/seedData';

export const ContactPage: React.FC = () => {
  const { settings, submitLead } = useSettings();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const cleanWhatsapp = (settings.whatsapp || '558596699347').replace(/\D/g, '');
  const directWhatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
    'Olá, Dan Araújo! Entrei em contato pela página Fale Conosco do seu site.'
  )}`;
  const instagramUrl = settings.instagramUrl || DAN_INSTAGRAM_URL;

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

      trackEvent('lead_submit', { targetTitle: 'Formulário Contato Dan Araújo' });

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
    <div className="min-h-screen bg-[#F8F9FB] text-[#0F172A]">
      <section className="bg-[#0B1220] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#1E293B]">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <span className="text-[#D4AF37] text-xs uppercase tracking-[0.2em] font-semibold block">
            Dan Araújo · {settings.creci || 'CRECI-CE 28075'}
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Entre em Contato
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Imóveis exclusivos de alto padrão, avaliação e aprovação de financiamento bancário em Fortaleza - CE.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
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
                    <div className="text-sm font-semibold">(85) 9669-9347</div>
                  </div>
                </a>

                <a
                  href={DAN_WHATSAPP_SHORTLINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-lg bg-[#F8F9FB] border border-slate-200 hover:border-[#C9A227] transition-colors"
                >
                  <ShieldCheck className="w-5 h-5 text-[#C9A227] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] text-slate-500 uppercase tracking-wider">Link Rápido WhatsApp</div>
                    <div className="text-xs font-medium text-[#0B1220] truncate">wa.me/message/ZZYFX5FQBRDZM1</div>
                  </div>
                </a>

                <div className="flex items-start gap-3 p-3.5 rounded-lg bg-[#F8F9FB] border border-slate-200">
                  <MapPin className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] text-slate-500 uppercase tracking-wider">Região de Atuação</div>
                    <div className="text-xs font-medium text-[#0B1220] leading-relaxed">
                      Fortaleza - CE (Meireles, Beira-Mar, Aldeota, Luciano Cavalcante, Eusébio, Cocó e Parquelândia)
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3.5 rounded-lg bg-[#F8F9FB] border border-slate-200">
                  <Clock className="w-5 h-5 text-[#C9A227] shrink-0" />
                  <div>
                    <div className="text-[11px] text-slate-500 uppercase tracking-wider">Atendimento</div>
                    <div className="text-xs font-medium text-[#0B1220]">Aberta 24 horas · Responde rapidamente</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3.5 rounded-lg bg-[#F8F9FB] border border-slate-200">
                  <ShieldCheck className="w-5 h-5 text-[#C9A227] shrink-0" />
                  <div>
                    <div className="text-[11px] text-slate-500 uppercase tracking-wider">Registro Profissional</div>
                    <div className="text-xs font-medium text-[#0B1220]">Dan Araújo · {settings.creci || 'CRECI-CE 28075'}</div>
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
                <span>@danmorei.13</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
            <h3 className="font-editorial text-2xl font-bold text-[#0B1220] mb-2">
              Envie sua Mensagem
            </h3>
            <p className="text-xs text-slate-600 mb-6">
              Conte o imóvel desejado, bairro em Fortaleza ou solicite avaliação e aprovação do seu financiamento bancário.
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
                    className="w-full px-4 py-2.5 rounded-lg bg-[#F8F9FB] border border-slate-300 text-sm text-[#0F172A] outline-none focus:border-[#0B1220]"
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
                      placeholder="(85) 99000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#F8F9FB] border border-slate-300 text-sm text-[#0F172A] outline-none focus:border-[#0B1220]"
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
                      className="w-full px-4 py-2.5 rounded-lg bg-[#F8F9FB] border border-slate-300 text-sm text-[#0F172A] outline-none focus:border-[#0B1220]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-600 font-semibold mb-1">
                    Como posso ajudar?
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Ex: Procuro apartamento vista mar no Meireles ou lançamento na Beira-Mar..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#F8F9FB] border border-slate-300 text-sm text-[#0F172A] outline-none focus:border-[#0B1220] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-[#C9A227] hover:bg-[#D4AF37] text-[#0B1220] font-bold py-3.5 rounded-md text-xs uppercase tracking-wider transition-colors disabled:opacity-50"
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
                  Obrigado pelo contato. Dan Araújo ({settings.creci || 'CRECI-CE 28075'}) retornará rapidamente pelo WhatsApp informado.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="px-5 py-2 rounded-md bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700"
                >
                  Enviar nova mensagem
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
