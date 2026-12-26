import React, { useState } from 'react';
import { ClientProfile, PeopleCount, LifeStage, HousingPreference, LifestyleVibe, LocationPriority } from '../types';
import {
  Search,
  Check,
  ChevronRight,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';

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
    'Apartamento Vista Mar no Meireles',
    'Breve Lançamento Beira-Mar 221 m²',
    'Residencial Piazza Luciano Cavalcante',
    'Studios Tonino Lamborghini Fortaleza',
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
    { id: 0, label: '1. Objetivo' },
    { id: 1, label: '2. Porte / Espaço' },
    { id: 2, label: '3. Localização' },
    { id: 3, label: '4. Modalidade' },
    { id: 4, label: '5. Orçamento (Opcional)' },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto space-y-5">
      {/* Conversational Search Input */}
      <div className="bg-white rounded-xl p-5 sm:p-7 shadow-2xl border border-slate-200/90">
        <div className="flex items-center justify-between gap-4 mb-2">
          <label className="font-editorial text-xl sm:text-3xl font-bold text-[#0B1220] tracking-tight">
            O que você ou sua empresa estão procurando?
          </label>
          {hasAnyFilter && (
            <button
              onClick={onReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#0B1220] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Limpar</span>
            </button>
          )}
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mb-4">
          Descreva o imóvel ideal em linguagem natural — vista mar, suítes, condomínio fechado, studio ou bairro desejado.
        </p>

        <div className="relative flex items-center">
          <Search className="absolute left-4 w-5 h-5 text-slate-400 shrink-0 pointer-events-none" />
          <input
            type="text"
            value={profile.freeTextQuery || ''}
            onChange={(e) => onChangeProfile({ freeTextQuery: e.target.value })}
            placeholder="Ex: Apartamento vista mar no Meireles ou lançamento na Beira-Mar..."
            className="w-full pl-12 pr-24 py-3.5 rounded-lg bg-[#F8F9FB] border border-slate-300 text-sm sm:text-base text-[#0F172A] placeholder:text-slate-400 outline-none focus:border-[#0B1220] focus:ring-1 focus:ring-[#0B1220] transition-colors"
          />
          {onScrollToResults && (
            <button
              onClick={onScrollToResults}
              className="absolute right-2 px-4 py-2 rounded-md bg-[#C9A227] hover:bg-[#D4AF37] text-[#0B1220] text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Buscar
            </button>
          )}
        </div>

        <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center gap-2 flex-wrap">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mr-1">
            Buscas frequentes:
          </span>
          {promptSuggestions.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => {
                onChangeProfile({ freeTextQuery: prompt });
                if (onScrollToResults) onScrollToResults();
              }}
              className="text-xs px-2.5 py-1 rounded bg-[#F8F9FB] hover:bg-[#0B1220] hover:text-white text-slate-700 border border-slate-200 transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Guided Consultative Flow */}
      <div className="bg-white rounded-xl p-5 sm:p-6 shadow-xl border border-slate-200/90 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            Atendimento guiado · <strong className="text-[#0B1220] tabular-nums">{totalMatches}</strong> {totalMatches === 1 ? 'opção encontrada' : 'opções encontradas'}
          </span>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTabStep(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeTabStep === tab.id
                    ? 'bg-[#0B1220] text-[#D4AF37]'
                    : 'bg-[#F8F9FB] text-slate-600 hover:text-[#0B1220]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Step 0: Objective */}
        {activeTabStep === 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fadeIn">
            {[
              {
                label: 'Vista Mar Meireles',
                desc: 'Varanda, alto padrão e exclusividade',
                apply: { freeTextQuery: 'meireles vista mar', lifeStage: 'casal' as LifeStage },
              },
              {
                label: 'Lançamento Beira-Mar',
                desc: '221 m², 04 suítes frente mar',
                apply: { freeTextQuery: 'beira-mar 221 lançamento', lifeStage: 'familia' as LifeStage },
              },
              {
                label: 'Luciano Cavalcante',
                desc: 'Residencial Piazza em valorização',
                apply: { freeTextQuery: 'piazza luciano cavalcante', lifeStage: 'familia' as LifeStage },
              },
              {
                label: 'Studios & Investimento',
                desc: 'Tonino Lamborghini em Fortaleza',
                apply: { freeTextQuery: 'tonino lamborghini studio', negotiationType: 'lancamento' as any },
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
                  className={`p-3.5 rounded-lg text-left border transition-colors ${
                    isSelected
                      ? 'border-[#0B1220] bg-[#0B1220] text-white'
                      : 'border-slate-200 bg-[#F8F9FB] hover:border-[#C9A227] text-[#0F172A]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <span className={`font-semibold text-xs ${isSelected ? 'text-[#D4AF37]' : 'text-[#0B1220]'}`}>
                      {item.label}
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />}
                  </div>
                  <span className={`text-[11px] block ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                    {item.desc}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Step 1: Scale / People */}
        {activeTabStep === 1 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fadeIn">
            {[
              { id: '1-2' as PeopleCount, label: 'Compacto / 1-2 pessoas', desc: 'Salas ou unidades ágeis' },
              { id: '3-4' as PeopleCount, label: 'Médio / 3-4 pessoas', desc: 'Módulos ou residências médias' },
              { id: '5+' as PeopleCount, label: 'Amplo / Grande porte', desc: 'Grandes operações ou 5+ pessoas' },
              { id: 'familia' as PeopleCount, label: 'Família / Conforto', desc: 'Condomínio e lazer completo' },
            ].map((item) => {
              const isSelected = profile.peopleCount === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onChangeProfile({ peopleCount: isSelected ? undefined : item.id })}
                  className={`p-3.5 rounded-lg text-left border transition-colors ${
                    isSelected
                      ? 'border-[#0B1220] bg-[#0B1220] text-white'
                      : 'border-slate-200 bg-[#F8F9FB] hover:border-[#C9A227] text-[#0F172A]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <span className={`font-semibold text-xs ${isSelected ? 'text-[#D4AF37]' : 'text-[#0B1220]'}`}>
                      {item.label}
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />}
                  </div>
                  <span className={`text-[11px] block ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                    {item.desc}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Step 2: Location / Highway corridor */}
        {activeTabStep === 2 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fadeIn">
            {[
              { reg: 'Meireles', desc: 'Vista mar e alto padrão consolidado' },
              { reg: 'Beira-Mar', desc: 'Frente mar e lançamentos exclusivos' },
              { reg: 'Luciano Cavalcante', desc: 'Expansão nobre e lazer completo' },
              { reg: 'Aldeota', desc: 'Centralidade, serviços e sofisticação' },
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
                  className={`p-3.5 rounded-lg text-left border transition-colors ${
                    isSelected
                      ? 'border-[#0B1220] bg-[#0B1220] text-white'
                      : 'border-slate-200 bg-[#F8F9FB] hover:border-[#C9A227] text-[#0F172A]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <span className={`font-semibold text-xs ${isSelected ? 'text-[#D4AF37]' : 'text-[#0B1220]'}`}>
                      {item.reg}
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />}
                  </div>
                  <span className={`text-[11px] block ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                    {item.desc}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Step 3: Negotiation Type */}
        {activeTabStep === 3 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 animate-fadeIn">
            {[
              { id: 'aluguel', label: 'Locação', desc: 'Flexibilidade operacional e mensalidade' },
              { id: 'venda', label: 'Compra / Aquisição', desc: 'Patrimônio próprio e valorização' },
              { id: 'todos', label: 'Tanto faz', desc: 'Comparar opções de venda e locação' },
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
                  className={`p-3.5 rounded-lg text-left border transition-colors ${
                    isSelected
                      ? 'border-[#0B1220] bg-[#0B1220] text-white'
                      : 'border-slate-200 bg-[#F8F9FB] hover:border-[#C9A227] text-[#0F172A]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <span className={`font-semibold text-xs ${isSelected ? 'text-[#D4AF37]' : 'text-[#0B1220]'}`}>
                      {item.label}
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />}
                  </div>
                  <span className={`text-[11px] block ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                    {item.desc}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Step 4: Budget */}
        {activeTabStep === 4 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fadeIn">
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
                  className={`p-3 rounded-lg text-xs font-semibold border transition-colors text-center tabular-nums ${
                    isSelected
                      ? 'bg-[#0B1220] text-[#D4AF37] border-[#0B1220]'
                      : 'bg-[#F8F9FB] text-slate-700 border-slate-200 hover:border-[#C9A227]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <div className="text-xs text-slate-500 truncate">
            {profile.preferredRegion ? `Região: ${profile.preferredRegion}` : 'Meireles · Beira-Mar · Aldeota · Luciano Cavalcante · Eusébio'}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {activeTabStep < 4 && (
              <button
                onClick={() => setActiveTabStep((prev) => Math.min(4, prev + 1))}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-md bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition-colors"
              >
                <span>Próximo</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
            {onScrollToResults && (
              <button
                onClick={onScrollToResults}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0B1220] hover:bg-[#111B2E] text-[#D4AF37] font-bold text-xs uppercase tracking-wider transition-colors"
              >
                <span>Ver resultados ({totalMatches})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
