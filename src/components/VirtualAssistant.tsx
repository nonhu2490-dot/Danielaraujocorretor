import React, { useState, useRef, useEffect } from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { MessageCircle, Send, X, Instagram, ArrowRight, Minimize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { trackEvent } from '../lib/analytics';
import { LUCAS_ASSETS, LUCAS_INSTAGRAM_URL } from '../lib/seedData';
import { MOTION_EASE } from './motion/CinematicMotion';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  timestamp: string;
  actionButtons?: Array<{
    label: string;
    actionType: 'whatsapp' | 'instagram' | 'catalog';
    url?: string;
  }>;
}

export const VirtualAssistant: React.FC<{ onNavigate?: (route: string) => void }> = ({ onNavigate }) => {
  const { settings, properties } = useSettings();
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpenedBefore, setHasOpenedBefore] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const cleanWhatsapp = (settings.whatsapp || '5599982000708').replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
    'Olá, Lucas Sarmento! Estava conversando pelo atendimento do seu site e gostaria de falar com você.'
  )}`;
  const instagramUrl = settings.instagramUrl || LUCAS_INSTAGRAM_URL;

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'assistant',
      text: 'Olá! Sou Lucas Sarmento (@lucassarmento_corretor, CRECI-MA 8.354), seu corretor em Imperatriz - MA. Trabalho com Aluguel, Venda, Compra e Administração — como posso ajudar você hoje?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      actionButtons: [
        { label: 'WhatsApp (99) 98200-0708', actionType: 'whatsapp', url: whatsappUrl },
        { label: '@lucassarmento_corretor', actionType: 'instagram', url: instagramUrl },
      ],
    },
  ]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      if (!hasOpenedBefore) {
        setHasOpenedBefore(true);
        trackEvent('page_view', { targetId: 'direct_chat_open', targetTitle: 'Atendimento Lucas Sarmento Aberto' });
      }
    }
  }, [isOpen, messages, hasOpenedBefore]);

  const generateLocalResponse = (query: string): { text: string; buttons?: ChatMessage['actionButtons'] } => {
    const q = query.toLowerCase();

    if (q.includes('ecopark') || q.includes('condom') || q.includes('segur')) {
      return {
        text: 'Tenho destaque no Condomínio Fechado EcoPark 3 em Imperatriz - MA: casa espaçosa com 04 quartos sendo 02 suítes e segurança 24 horas. Quer agendar uma visita?',
        buttons: [
          { label: 'Ver Imóveis', actionType: 'catalog' },
          { label: 'Me chamar no WhatsApp', actionType: 'whatsapp', url: whatsappUrl },
        ],
      };
    }

    if (q.includes('tres poderes') || q.includes('três poderes') || q.includes('mobili') || q.includes('exclusive') || q.includes('apart')) {
      return {
        text: 'No bairro Três Poderes tenho apartamento mobiliado porteira fechada no Ed. Exclusive (02 quartos) — pronto para entrar e morar ou investir!',
        buttons: [
          { label: 'Ver Catálogo', actionType: 'catalog' },
          { label: 'WhatsApp (99) 98200-0708', actionType: 'whatsapp', url: whatsappUrl },
        ],
      };
    }

    if (q.includes('telefone') || q.includes('whatsapp') || q.includes('contato') || q.includes('hor') || q.includes('endereço')) {
      return {
        text: 'Você fala diretamente comigo pelo WhatsApp (99) 98200-0708 ou no meu Instagram @lucassarmento_corretor. Atendo em Imperatriz - MA (CRECI-MA 8.354).',
        buttons: [
          { label: 'Abrir WhatsApp (99) 98200-0708', actionType: 'whatsapp', url: whatsappUrl },
          { label: '@lucassarmento_corretor', actionType: 'instagram', url: instagramUrl },
        ],
      };
    }

    if (q.includes('parque') || q.includes('mans') || q.includes('carro') || q.includes('lote') || q.includes('permuta')) {
      return {
        text: 'No Parque das Mansões tenho uma casa ampla de R$ 900.000 que aceita carro e lote na negociação! Me chama no WhatsApp que te passo todos os detalhes.',
        buttons: [
          { label: 'Ver Catálogo', actionType: 'catalog' },
          { label: 'Falar no WhatsApp', actionType: 'whatsapp', url: whatsappUrl },
        ],
      };
    }

    const count = properties.filter((p) => p.published).length;
    return {
      text: `Tenho ${count} imóveis em destaque em Imperatriz - MA. Me conta o que você procura ou me chama direto no WhatsApp (99) 98200-0708 que encontro a melhor opção para você!`,
      buttons: [
        { label: 'Chamar no WhatsApp', actionType: 'whatsapp', url: whatsappUrl },
        { label: '@lucassarmento_corretor', actionType: 'instagram', url: instagramUrl },
      ],
    };
  };

  const handleSendMessage = async (userText: string) => {
    if (!userText.trim()) return;

    const userMessage: ChatMessage = {
      id: 'msg_' + Date.now(),
      sender: 'user',
      text: userText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: messages.slice(-5),
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.reply) {
          setMessages((prev) => [
            ...prev,
            {
              id: 'msg_' + (Date.now() + 1),
              sender: 'assistant',
              text: data.reply,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              actionButtons: [
                { label: 'WhatsApp (99) 98200-0708', actionType: 'whatsapp', url: whatsappUrl },
                { label: '@lucassarmento_corretor', actionType: 'instagram', url: instagramUrl },
              ],
            },
          ]);
          setIsTyping(false);
          return;
        }
      }
    } catch {
      // Fallback below
    }

    setTimeout(() => {
      const fallback = generateLocalResponse(userText);
      setMessages((prev) => [
        ...prev,
        {
          id: 'msg_' + (Date.now() + 1),
          sender: 'assistant',
          text: fallback.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actionButtons: fallback.buttons,
        },
      ]);
      setIsTyping(false);
    }, 420);
  };

  const quickQuestions = [
    'Casa no EcoPark 3',
    'Apartamento Três Poderes',
    'Casa Parque das Mansões',
    'Seu WhatsApp e contato',
  ];

  return (
    <aside
      aria-label="Atendimento Lucas Sarmento"
      className={
        isOpen
          ? 'fixed left-3 right-3 bottom-3 sm:left-6 sm:right-auto sm:bottom-6 z-50'
          : 'fixed bottom-4 left-3 sm:bottom-6 sm:left-6 z-40'
      }
    >
      {!isOpen && (
        <motion.button
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.2, ease: MOTION_EASE }}
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-3 glass-obsidian text-white p-1.5 sm:pr-4 rounded-full shadow-2xl border border-[#C9A227]/60 hover:border-[#EBD27B] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227]"
          title="Falar com Lucas Sarmento"
        >
          <img
            src={settings.avatarUrl || LUCAS_ASSETS.avatarCircle}
            alt="Lucas Sarmento"
            referrerPolicy="no-referrer"
            onError={(e) => {
              const target = e.currentTarget;
              if (target.dataset.fallbackApplied) return;
              target.dataset.fallbackApplied = '1';
              target.src = LUCAS_ASSETS.avatarCircle;
            }}
            className="w-10 h-10 rounded-full object-cover object-top border border-[#C9A227]/50 shrink-0"
          />
          <div className="hidden sm:flex flex-col text-left leading-tight">
            <span className="text-xs font-semibold text-white">Lucas Sarmento</span>
            <span className="text-[10px] text-[#D9B643]">Fala com o seu &quot;Corretor&quot;</span>
          </div>
        </motion.button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.24, ease: MOTION_EASE }}
            className="w-full sm:w-[392px] h-[min(510px,calc(100dvh-96px))] max-w-full bg-[#F7F8FA] border border-slate-200 rounded-xl shadow-2xl flex flex-col overflow-hidden text-[#0B1220]"
          >
            <div className="bg-[#060B15] bg-architectural-grid text-white px-4 py-3.5 flex items-center justify-between border-b border-[#1E293B]">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={settings.avatarUrl || LUCAS_ASSETS.avatarCircle}
                  alt="Lucas Sarmento"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.dataset.fallbackApplied) return;
                    target.dataset.fallbackApplied = '1';
                    target.src = LUCAS_ASSETS.avatarCircle;
                  }}
                  className="w-10 h-10 rounded-full object-cover object-top border border-[#C9A227]/60 shrink-0"
                />
                <div>
                  <span className="font-editorial text-sm font-bold text-white block leading-tight">
                    Lucas Sarmento
                  </span>
                  <span className="text-[11px] text-[#D9B643] block">
                    Corretor · CRECI-MA 8.354
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                  title="Minimizar"
                >
                  <Minimize2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                  title="Fechar"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs bg-[#F7F8FA]">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: MOTION_EASE }}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg px-3.5 py-2.5 leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#0B1220] text-white'
                        : 'bg-white border border-slate-200 text-[#0B1220] shadow-xs'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>
                    <span className="text-[10px] mt-1 block text-right tabular-nums text-slate-400">
                      {msg.timestamp}
                    </span>
                  </div>

                  {msg.actionButtons && msg.actionButtons.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5 max-w-[85%]">
                      {msg.actionButtons.map((btn, i) => {
                        if (btn.actionType === 'whatsapp') {
                          return (
                            <a
                              key={i}
                              href={btn.url || whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#25D366] hover:bg-[#20BA5A] text-white text-[11px] font-semibold transition-colors"
                            >
                              <MessageCircle className="w-3 h-3 fill-white" />
                              <span>{btn.label}</span>
                            </a>
                          );
                        }
                        if (btn.actionType === 'instagram') {
                          return (
                            <a
                              key={i}
                              href={btn.url || instagramUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#0B1220] hover:bg-[#1E293B] text-[#D9B643] text-[11px] font-semibold transition-colors"
                            >
                              <Instagram className="w-3 h-3" />
                              <span>{btn.label}</span>
                            </a>
                          );
                        }
                        return (
                          <button
                            key={i}
                            onClick={() => {
                              setIsOpen(false);
                              if (onNavigate) onNavigate('/imoveis');
                              else window.location.href = '/imoveis';
                            }}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white hover:bg-[#0B1220] hover:text-white border border-slate-300 text-[#0B1220] text-[11px] font-semibold transition-colors"
                          >
                            <span>{btn.label}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </motion.div>
              ))}

              {isTyping && (
                <div className="text-[11px] text-slate-500 pl-1">
                  Lucas Sarmento está escrevendo...
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="px-3 py-2 border-t border-slate-200 bg-white overflow-x-auto flex gap-1.5 no-scrollbar">
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  className="px-2.5 py-1 rounded-md bg-[#F7F8FA] hover:bg-[#C9A227]/15 border border-slate-200 text-[#0B1220] text-[10px] whitespace-nowrap font-medium transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ex: Quero ver a casa no EcoPark 3..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 min-w-0 px-3 py-2 text-base sm:text-xs rounded-md border border-slate-300 focus:outline-none focus:border-[#0B1220] text-slate-800"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="p-2.5 sm:p-2 bg-[#C9A227] hover:bg-[#D9B643] text-[#0B1220] rounded-md disabled:opacity-40 transition-colors btn-gold-shimmer shrink-0"
                aria-label="Enviar mensagem"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
};
