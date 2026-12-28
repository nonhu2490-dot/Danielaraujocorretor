import React, { useState } from 'react';
import { ClientProfile, PeopleCount, LifeStage, HousingPreference, LifestyleVibe, LocationPriority } from '../types';
import {
  Search,
  Check,
  ChevronRight,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOTION_EASE } from './motion/CinematicMotion';

interface SmartMatchingFinderProps {
  profile: ClientProfile;
  onChangeProfile: (updated: Partial<ClientProfile>) => void;
  onReset: () => void;
  totalMatches: number;
  onScrollToResults?: () => void;
}

export const SmartMatchingFinder: React.FC<SmartMatchingFinderProps> = ({
  profile,
  onChangeProfile,
  onReset,
  totalMatches,
  onScrollToResults,
}) => {
  const [activeTabStep, setActiveTabStep] = useState<number>(0);

  const promptSuggestions = [
    'Casa no Condomínio EcoPark 3',
    'Apartamento mobiliado Três Poderes',
    'Casa ampla Parque das Mansões',
    'Jardim Tropical para família',
  ];

  const hasAnyFilter =
    Boolean(profile.freeTextQuery) ||
    Boolean(profile.peopleCount) ||
    Boolean(profile.lifeStage) ||
    profile.isStudent === true ||
    profile.nearUniversity === true ||
    Boolean(profile.housingPreference) ||
    Boolean(profile.lifestyle) ||
    Boolean(profile.locationPriority) ||
    Boolean(profile.maxBudget) ||
    Boolean(profile.preferredRegion);

  const tabs = [
    { id: 0, label: '01. Objetivo' },
    { id: 1, label: '02. Perfil' },
    { id: 2, label: '03. Bairro' },
    { id: 3, label: '04. Modalidade' },
    { id: 4, label: '05. Valor' },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="glass-ivory rounded-2xl shadow-[0_28px_70px_-16px_rgba(6,11,21,0.52)] border border-white/80 overflow-hidden">
        {/* Top Conversational Search Band */}
        <div className="p-4 sm:p-7 pb-4 sm:pb-5 border-b border-slate-200/80">
          <div className="flex items-start sm:items-center justify-between gap-3 mb-1.5">
            <label className="font-editorial text-lg min-[390px]:text-xl sm:text-3xl font-bold text-[#0B1220] tracking-tight leading-snug">
              Qual imóvel você procura em Imperatriz?
            </label>
            {hasAnyFilter && (
              <button
                onClick={onReset}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0B1220] whitespace-nowrap shrink-0 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Limpar</span>
              </button>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mb-4 leading-relaxed">
            Descreva o que deseja — condomínio fechado no EcoPark 3, apartamento mobiliado no Três Poderes, casa ampla no Parque das Mansões ou bairro preferido.
          </p>

          <div className="relative flex items-center group">
            <Search className="absolute left-3.5 sm:left-4 w-4 h-4 sm:w-5 sm:h-5 text-slate-400 group-focus-within:text-[#C9A227] transition-colors shrink-0 pointer-events-none" />
            <input
              type="text"
              value={profile.freeTextQuery || ''}
              onChange={(e) => onChangeProfile({ freeTextQuery: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && onScrollToResults) onScrollToResults();
              }}
              placeholder="Ex: Casa no EcoPark 3..."
              className="w-full pl-10 sm:pl-12 pr-24 sm:pr-28 py-3 sm:py-3.5 rounded-xl bg-white border border-slate-300/90 text-base text-[#0B1220] placeholder:text-slate-400 outline-none focus:border-[#C9A227] focus:ring-2 focus:ring-[#C9A227]/20 transition-all shadow-xs"
            />
            {onScrollToResults && (
              <button
                onClick={onScrollToResults}
                className="btn-gold-shimmer absolute right-1.5 sm:right-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-lg bg-gradient-to-r from-[#C9A227] via-[#DFC05B] to-[#C9A227] text-[#0B1220] text-xs font-bold uppercase tracking-wider transition-all hover:shadow-[0_4px_16px_rgba(201,162,39,0.45)]"
              >
                Buscar
              </button>
            )}
          </div>

          <div className="mt-3.5 flex items-center gap-x-2.5 gap-y-1.5 flex-wrap">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Sugestões:
            </span>
            {promptSuggestions.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => {
                  onChangeProfile({ freeTextQuery: prompt });
                  if (onScrollToResults) onScrollToResults();
                }}
                className="text-xs px-2.5 py-1 rounded-md bg-slate-100/90 hover:bg-[#0B1220] hover:text-[#EBD27B] text-slate-700 transition-colors whitespace-nowrap"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Lower Guided Filter Band */}
        <div className="p-4 sm:p-6 bg-[#F7F8FA]/80 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200/70">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-600 tabular-nums">
              Curadoria guiada · <strong className="text-[#0B1220]">{totalMatches}</strong>{' '}
              {totalMatches === 1 ? 'opção encontrada' : 'opções encontradas'}
            </span>

            <div className="flex items-center gap-1 overflow-x-auto pb-0.5 no-scrollbar p-1 rounded-lg bg-slate-200/60">
              {tabs.map((tab) => {
                const active = activeTabStep === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTabStep(tab.id)}
                    className={`relative px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors shrink-0 ${
                      active ? 'text-[#EBD27B]' : 'text-slate-600 hover:text-[#0B1220]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="finder-active-tab"
                        transition={{ duration: 0.3, ease: MOTION_EASE }}
                        className="absolute inset-0 bg-[#0B1220] rounded-md shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="min-h-[78px]">
            <AnimatePresence mode="wait">
              {activeTabStep === 0 && (
                <motion.div
                  key="step-0"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: MOTION_EASE }}
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
                >
                  {[
                    {
                      label: 'Condomínio EcoPark 3',
                      desc: '4 quartos (2 suítes) e segurança 24h',
                      apply: { freeTextQuery: 'ecopark 3 condomínio', lifeStage: 'familia' as LifeStage },
                    },
                    {
                      label: 'Três Poderes Mobiliado',
                      desc: 'Ed. Exclusive porteira fechada',
                      apply: { freeTextQuery: 'três poderes mobiliado exclusive', lifeStage: 'casal' as LifeStage },
                    },
                    {
                      label: 'Parque das Mansões',
                      desc: 'Casa ampla — aceita carro e lote',
                      apply: { freeTextQuery: 'parque das mansões carro lote', lifeStage: 'familia' as LifeStage },
                    },
                    {
                      label: 'Aluguel em Imperatriz',
                      desc: 'Opções prontas para locação',
                      apply: { freeTextQuery: 'locação aluguel river side', negotiationType: 'aluguel' as any },
                    },
                  ].map((item, idx) => {
                    const isSelected = Boolean(profile.freeTextQuery && profile.freeTextQuery === item.apply.freeTextQuery);
                    return (
                      <button
                        key={idx}
                        onClick={() =>
                          onChangeProfile(
                            isSelected ? { freeTextQuery: '', lifeStage: undefined } : item.apply
                          )
                        }
                        className={`p-3.5 rounded-lg text-left border transition-all duration-200 ${
                          isSelected
                            ? 'border-[#0B1220] bg-[#0B1220] text-white shadow-md'
                            : 'border-slate-200 bg-white hover:border-[#C9A227] hover:-translate-y-0.5 text-[#0B1220]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-0.5">
                          <span className={`font-semibold text-xs ${isSelected ? 'text-[#EBD27B]' : 'text-[#0B1220]'}`}>
                            {item.label}
                          </span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#EBD27B] shrink-0" />}
                        </div>
                        <span className={`text-[11px] block ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                          {item.desc}
                        </span>
                      </button>
                    );
                  })}
                </motion.div>
              )}

              {activeTabStep === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: MOTION_EASE }}
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
                >
                  {[
                    { id: '1-2' as PeopleCount, label: 'Solteiro / Casal', desc: 'Apartamentos práticos e mobiliados' },
                    { id: '3-4' as PeopleCount, label: 'Família / 2-3 quartos', desc: 'Conforto e excelente localização' },
                    { id: '5+' as PeopleCount, label: 'Família grande / 4+ quartos', desc: 'Casas espaçosas com suítes' },
                    { id: 'familia' as PeopleCount, label: 'Condomínio fechado', desc: 'Segurança 24h para sua família' },
                  ].map((item) => {
                    const isSelected = profile.peopleCount === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => onChangeProfile({ peopleCount: isSelected ? undefined : item.id })}
                        className={`p-3.5 rounded-lg text-left border transition-all duration-200 ${
                          isSelected
                            ? 'border-[#0B1220] bg-[#0B1220] text-white shadow-md'
                            : 'border-slate-200 bg-white hover:border-[#C9A227] hover:-translate-y-0.5 text-[#0B1220]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-0.5">
                          <span className={`font-semibold text-xs ${isSelected ? 'text-[#EBD27B]' : 'text-[#0B1220]'}`}>
                            {item.label}
                          </span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#EBD27B] shrink-0" />}
                        </div>
                        <span className={`text-[11px] block ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                          {item.desc}
                        </span>
                      </button>
                    );
                  })}
                </motion.div>
              )}

              {activeTabStep === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: MOTION_EASE }}
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
                >
                  {[
                    { reg: 'EcoPark 3', desc: 'Condomínio fechado e segurança 24h' },
                    { reg: 'Três Poderes', desc: 'Localização central e apartamentos' },
                    { reg: 'Parque das Mansões', desc: 'Casas amplas e ótimo terreno' },
                    { reg: 'Jardim Tropical', desc: 'Bairro residencial tranquilo' },
                  ].map((item) => {
                    const isSelected = profile.preferredRegion === item.reg;
                    return (
                      <button
                        key={item.reg}
                        onClick={() =>
                          onChangeProfile({
                            preferredRegion: isSelected ? undefined : item.reg,
                            locationPriority: isSelected ? undefined : ('metro_transporte' as LocationPriority),
                          })
                        }
                        className={`p-3.5 rounded-lg text-left border transition-all duration-200 ${
                          isSelected
                            ? 'border-[#0B1220] bg-[#0B1220] text-white shadow-md'
                            : 'border-slate-200 bg-white hover:border-[#C9A227] hover:-translate-y-0.5 text-[#0B1220]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-0.5">
                          <span className={`font-semibold text-xs ${isSelected ? 'text-[#EBD27B]' : 'text-[#0B1220]'}`}>
                            {item.reg}
                          </span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#EBD27B] shrink-0" />}
                        </div>
                        <span className={`text-[11px] block ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                          {item.desc}
                        </span>
                      </button>
                    );
                  })}
                </motion.div>
              )}

              {activeTabStep === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: MOTION_EASE }}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
                >
                  {[
                    { id: 'aluguel', label: 'Aluguel / Locação', desc: 'Praticidade e administração com Lucas Sarmento' },
                    { id: 'venda', label: 'Compra / Venda', desc: 'Patrimônio próprio e possibilidades de permuta' },
                    { id: 'todos', label: 'Ver todas as opções', desc: 'Comparar imóveis para venda e locação' },
                  ].map((item) => {
                    const isSelected = (profile.negotiationType || 'todos') === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() =>
                          onChangeProfile({
                            negotiationType: item.id as any,
                            housingPreference: item.id === 'venda' ? ('exclusivo' as HousingPreference) : ('flexivel' as HousingPreference),
                          })
                        }
                        className={`p-3.5 rounded-lg text-left border transition-all duration-200 ${
                          isSelected
                            ? 'border-[#0B1220] bg-[#0B1220] text-white shadow-md'
                            : 'border-slate-200 bg-white hover:border-[#C9A227] hover:-translate-y-0.5 text-[#0B1220]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-0.5">
                          <span className={`font-semibold text-xs ${isSelected ? 'text-[#EBD27B]' : 'text-[#0B1220]'}`}>
                            {item.label}
                          </span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#EBD27B] shrink-0" />}
                        </div>
                        <span className={`text-[11px] block ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                          {item.desc}
                        </span>
                      </button>
                    );
                  })}
                </motion.div>
              )}

              {activeTabStep === 4 && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: MOTION_EASE }}
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
                >
                  {[
                    { label: 'Até R$ 450 mil', value: 450000, type: 'venda' },
                    { label: 'Até R$ 700 mil', value: 700000, type: 'venda' },
                    { label: 'Até R$ 1 mi', value: 1000000, type: 'venda' },
                    { label: 'Acima de R$ 1 mi', value: 5000000, type: 'venda' },
                  ].map((item, idx) => {
                    const isSelected = profile.maxBudget === item.value;
                    return (
                      <button
                        key={idx}
                        onClick={() =>
                          onChangeProfile({
                            maxBudget: isSelected ? undefined : item.value,
                            negotiationType: isSelected ? undefined : (item.type as any),
                            lifestyle: 'quieto_homeoffice' as LifestyleVibe,
                          })
                        }
                        className={`p-3.5 rounded-lg text-xs font-semibold border transition-all duration-200 text-center tabular-nums ${
                          isSelected
                            ? 'bg-[#0B1220] text-[#EBD27B] border-[#0B1220] shadow-md'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-[#C9A227] hover:-translate-y-0.5'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="pt-3 border-t border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
            <div className="text-[11px] sm:text-xs text-slate-500 truncate">
              {profile.preferredRegion ? `Região: ${profile.preferredRegion}` : 'EcoPark 3 · Três Poderes · Parque das Mansões · Jardim Tropical'}
            </div>
            <div className="flex items-center justify-end gap-2 shrink-0">
              {activeTabStep < 4 && (
                <button
                  onClick={() => setActiveTabStep((prev) => Math.min(4, prev + 1))}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-md bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors"
                >
                  <span>Próximo</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
              {onScrollToResults && (
                <button
                  onClick={onScrollToResults}
                  className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-md bg-[#0B1220] hover:bg-[#111B2E] text-[#EBD27B] font-bold text-xs uppercase tracking-wider transition-colors whitespace-nowrap"
                >
                  <span>Ver ({totalMatches})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
