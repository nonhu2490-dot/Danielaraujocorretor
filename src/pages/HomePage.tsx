import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { PropertyCard } from '../components/PropertyCard';
import { FinancingSimulator } from '../components/FinancingSimulator';
import { SmartMatchingFinder } from '../components/SmartMatchingFinder';
import { Property, LeadInterest, ClientProfile, PROPERTY_TYPE_OPTIONS } from '../types';
import { formatPriceBRL } from '../lib/format';
import { calculateSmartMatches } from '../lib/smartMatch';
import { LUCAS_ASSETS, LUCAS_INSTAGRAM_URL, LUCAS_BIO_LINK } from '../lib/seedData';
import {
  ShieldCheck,
  Award,
  ArrowRight,
  MessageCircle,
  Home,
  MapPin,
  TrendingUp,
  Users,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  Play,
  Pause,
  Instagram,
  Phone,
  ExternalLink,
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { NumberTicker } from '../components/ui/NumberTicker';
import {
  CinematicReveal,
  ArchitecturalAperture,
  EditorialTextReveal,
  ArchitecturalDivider,
  StaggerGrid,
  StaggerItem,
  MagneticCta,
  SpotlightSurface,
  MarqueeStrip,
  MOTION_EASE,
} from '../components/motion/CinematicMotion';

interface HomePageProps {
  navigate: (route: string) => void;
  onOpenLeadModal: (property?: Property, defaultInterest?: LeadInterest) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate, onOpenLeadModal }) => {
  const { settings, properties, developments } = useSettings();

  const [profile, setProfile] = useState<ClientProfile>({});
  const [showTechnicalFilters, setShowTechnicalFilters] = useState<boolean>(false);
  const [techPurpose, setTechPurpose] = useState<string>('todos');
  const [techType, setTechType] = useState<string>('todos');
  const [techMinArea, setTechMinArea] = useState<number>(0);

  const resultsRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  // Scroll-linked hero parallax depth
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroBgY = useTransform(heroScroll, [0, 1], ['0%', '20%']);
  const heroBgScale = useTransform(heroScroll, [0, 1], [1, 1.1]);
  const heroTextY = useTransform(heroScroll, [0, 1], ['0%', '14%']);
  const heroTextOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.22]);

  const handleUpdateProfile = (updated: Partial<ClientProfile>) => {
    setProfile((prev) => ({ ...prev, ...updated }));
  };

  const handleResetProfile = () => {
    setProfile({});
    setTechPurpose('todos');
    setTechType('todos');
    setTechMinArea(0);
  };

  const scrollToResults = () => {
    resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const { results: smartMatchedResults, personalizedSummary } = useMemo(() => {
    return calculateSmartMatches(properties, profile);
  }, [properties, profile]);

  const displayProperties = useMemo(() => {
    return smartMatchedResults.filter((item) => {
      const p = item.property;
      if (techPurpose !== 'todos' && p.negotiationType !== techPurpose) return false;
      if (techType !== 'todos' && p.propertyType !== techType) return false;
      if (techMinArea > 0 && p.area < techMinArea) return false;
      return true;
    });
  }, [smartMatchedResults, techPurpose, techType, techMinArea]);

  // Hero property photo slideshow with smooth Ken Burns crossfade
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);

  const heroSlides = useMemo(() => {
    const list: { id: string; image: string; title: string; subtitle: string }[] = [];

    properties.forEach((prop) => {
      const img = prop.mainImage || (prop.gallery && prop.gallery[0]);
      if (img && list.length < 8) {
        list.push({
          id: `prop-${prop.id}`,
          image: img,
          title: prop.title,
          subtitle: `${prop.neighborhood}, ${prop.city}`,
        });
      }
    });

    if (list.length === 0) {
      list.push(
        {
          id: 'ls-fb-1',
          image: LUCAS_ASSETS.housePergola,
          title: 'Condomínio Fechado EcoPark 3',
          subtitle: 'EcoPark 3, Imperatriz - MA',
        },
        {
          id: 'ls-fb-2',
          image: LUCAS_ASSETS.aptTresPoderes,
          title: 'Apartamento Mobiliado Porteira Fechada',
          subtitle: 'Três Poderes, Imperatriz - MA',
        },
        {
          id: 'ls-fb-3',
          image: LUCAS_ASSETS.parqueMansoes,
          title: 'Casa Ampla no Parque das Mansões',
          subtitle: 'Parque das Mansões, Imperatriz - MA',
        },
        {
          id: 'ls-fb-4',
          image: LUCAS_ASSETS.livingModern,
          title: 'Ambientes Amplos e Planejados',
          subtitle: 'Imperatriz - MA',
        }
      );
    }

    return list;
  }, [properties]);

  useEffect(() => {
    if (!isAutoPlaying || heroSlides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5600);
    return () => clearInterval(interval);
  }, [isAutoPlaying, heroSlides.length]);

  const currentSlideData = heroSlides[currentSlide] || heroSlides[0];
  const cleanWhatsapp = (settings.whatsapp || '5599982000708').replace(/\D/g, '');
  const directWhatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
    'Olá, Lucas Sarmento! Acessei o seu site e gostaria de atendimento sobre imóveis em Imperatriz - MA.'
  )}`;
  const instagramUrl = settings.instagramUrl || LUCAS_INSTAGRAM_URL;

  const marqueeItems = [
    'Imperatriz - MA',
    'Condomínio EcoPark 3',
    'Três Poderes',
    'Aluguel • Venda • Compra • Administração',
    'Parque das Mansões',
    'CRECI-MA 8.354',
    'Ed. Exclusive',
    'Jardim Tropical',
    'Ed. River Side',
  ];

  // Asymmetric Bento Showcase of verified Imperatriz - MA neighborhoods
  const operatingRegions = [
    {
      city: 'EcoPark 3',
      kicker: 'Condomínio Fechado',
      detail: 'Casas espaçosas com 4 quartos, suítes e segurança 24 horas para sua família.',
      image: LUCAS_ASSETS.ecopark3Ext,
      span: 'lg:col-span-7',
      height: 'min-h-[260px] sm:min-h-[300px]',
    },
    {
      city: 'Três Poderes',
      kicker: 'Ed. Exclusive',
      detail: 'Apartamentos mobiliados porteira fechada, prontos para morar ou investir.',
      image: LUCAS_ASSETS.aptTresPoderes,
      span: 'lg:col-span-5',
      height: 'min-h-[260px] sm:min-h-[300px]',
    },
    {
      city: 'Parque das Mansões',
      kicker: 'Amplo Espaço',
      detail: 'Residências espaçosas — opções com facilidade de aceitar carro e lote.',
      image: LUCAS_ASSETS.parqueMansoes,
      span: 'lg:col-span-5',
      height: 'min-h-[230px] sm:min-h-[260px]',
    },
    {
      city: 'Jardim Tropical',
      kicker: 'Residencial',
      detail: 'Casas soltas dos 2 lados em bairro tranquilo e valorizado em Imperatriz.',
      image: LUCAS_ASSETS.houseWoodGarage,
      span: 'lg:col-span-4',
      height: 'min-h-[230px] sm:min-h-[260px]',
    },
    {
      city: 'Ed. River Side',
      kicker: 'Locação Prática',
      detail: 'Unidades ideais para solteiros, casais e estudantes com ótima localização.',
      image: LUCAS_ASSETS.aptSofa,
      span: 'lg:col-span-3',
      height: 'min-h-[230px] sm:min-h-[260px]',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#0B1220] overflow-x-clip">
      {/* 1. CINEMATIC FULL-PRESENCE PARALLAX HERO */}
      <section
        ref={heroRef}
        className="relative film-grain pt-10 sm:pt-20 pb-16 sm:pb-24 px-3.5 sm:px-6 lg:px-8 bg-[#060B15] text-white overflow-hidden"
      >
        <motion.div
          style={{ y: heroBgY, scale: heroBgScale }}
          className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none will-change-transform"
        >
          <AnimatePresence mode="sync">
            {currentSlideData && (
              <motion.div
                key={currentSlideData.id}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1.0 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 w-full h-full"
              >
                <img
                  src={currentSlideData.image}
                  alt={currentSlideData.title}
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-center animate-ken-burns"
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Subtle blueprint lines + deep measured luxury scrims */}
          <div className="absolute inset-0 bg-architectural-grid opacity-55" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,162,39,0.16),transparent_60%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060B15]/88 via-[#060B15]/68 to-[#060B15]/96" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060B15] to-transparent z-10" />
        </motion.div>

        <motion.div
          style={{ y: heroTextY, opacity: heroTextOpacity }}
          className="max-w-5xl mx-auto relative z-10 text-center space-y-6 mb-12 will-change-transform"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: MOTION_EASE }}
            className="text-xs sm:text-[13px] uppercase tracking-[0.26em] text-[#EBD27B] font-semibold"
          >
            {settings.commercialName || 'Lucas Sarmento'} · Corretor de Imóveis · {settings.creci || 'CRECI-MA 8.354'}
          </motion.p>

          <EditorialTextReveal
            as="h1"
            immediate
            delay={0.08}
            stagger={0.045}
            text={settings.heroTitle || 'Fala com o seu "Corretor" em Imperatriz'}
            className="font-editorial text-[2rem] min-[390px]:text-4xl sm:text-6xl lg:text-[4.1rem] font-bold tracking-tight text-white leading-[1.08] text-balance max-w-4xl mx-auto"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.24, ease: MOTION_EASE }}
            className="text-sm sm:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed font-light"
          >
            {settings.heroSubtitle ||
              'Aluguel • Venda • Compra • Administração — casas em condomínio fechado, apartamentos mobiliados e oportunidades reais nos melhores bairros de Imperatriz - MA.'}
          </motion.p>

          {/* Editorial slide reel controls with live progress bars */}
          {heroSlides.length > 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="flex flex-col items-center gap-3 pt-2"
            >
              <div className="flex flex-wrap items-center justify-center gap-3">
                <span className="text-xs text-slate-200 max-w-xs truncate">
                  {currentSlideData?.title} ·{' '}
                  <span className="text-[#EBD27B]">{currentSlideData?.subtitle}</span>
                </span>

                <div className="inline-flex items-center gap-1 px-2 py-1 rounded-md glass-obsidian">
                  <button
                    type="button"
                    onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
                    aria-label="Foto anterior"
                    className="p-1 text-slate-300 hover:text-white transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[11px] text-slate-200 px-1 tabular-nums">
                    {String(currentSlide + 1).padStart(2, '0')} / {String(heroSlides.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
                    aria-label="Próxima foto"
                    className="p-1 text-slate-300 hover:text-white transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAutoPlaying((prev) => !prev)}
                    aria-label={isAutoPlaying ? 'Pausar apresentação' : 'Continuar apresentação'}
                    className="p-1 text-[#EBD27B] hover:text-white transition-colors"
                  >
                    {isAutoPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 w-48 max-w-full">
                {heroSlides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Ver slide ${idx + 1}`}
                    onClick={() => setCurrentSlide(idx)}
                    className="relative flex-1 h-[2px] bg-white/20 rounded-full overflow-hidden"
                  >
                    {idx === currentSlide && (
                      <span
                        key={`${s.id}-${isAutoPlaying ? 'play' : 'pause'}`}
                        className={`absolute inset-0 bg-gradient-to-r from-[#C9A227] to-[#F1DC92] ${
                          isAutoPlaying ? 'animate-slide-progress' : 'w-full'
                        }`}
                      />
                    )}
                    {idx < currentSlide && (
                      <span className="absolute inset-0 bg-[#C9A227]/70" />
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Central Client-Centric Search Engine */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.82, delay: 0.32, ease: MOTION_EASE }}
          className="relative z-20"
        >
          <SmartMatchingFinder
            profile={profile}
            onChangeProfile={handleUpdateProfile}
            onReset={handleResetProfile}
            totalMatches={displayProperties.length}
            onScrollToResults={scrollToResults}
          />
        </motion.div>
      </section>

      {/* 2. INFINITE ARCHITECTURAL MARQUEE RIBBON */}
      <MarqueeStrip items={marqueeItems} />

      {/* 3. VERIFIED CREDIBILITY STRIP */}
      <section className="py-12 sm:py-14 bg-white border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerGrid
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-slate-200 text-center"
            stagger={0.07}
          >
            <StaggerItem className="px-4">
              <span className="font-editorial text-3xl sm:text-5xl font-bold text-[#0B1220] block tabular-nums tracking-tight">
                8.354
              </span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#9A7A12] font-semibold mt-2 block">
                CRECI-MA Oficial
              </span>
            </StaggerItem>
            <StaggerItem className="px-4">
              <span className="font-editorial text-3xl sm:text-5xl font-bold text-[#0B1220] block tabular-nums tracking-tight">
                <NumberTicker value={475} />
              </span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-slate-500 font-semibold mt-2 block">
                Publicações @lucassarmento_corretor
              </span>
            </StaggerItem>
            <StaggerItem className="px-4">
              <span className="font-editorial text-3xl sm:text-5xl font-bold text-[#0B1220] block tabular-nums tracking-tight">
                1.710
              </span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-slate-500 font-semibold mt-2 block">
                Seguidores no Instagram
              </span>
            </StaggerItem>
            <StaggerItem className="px-4">
              <span className="font-editorial text-3xl sm:text-5xl font-bold text-[#0B1220] block tabular-nums tracking-tight">
                <NumberTicker value={properties.length > 0 ? properties.length : 3} />
              </span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-slate-500 font-semibold mt-2 block">
                Imóveis em Destaque
              </span>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 4. CURATED PORTFOLIO GRID */}
      <section ref={resultsRef} className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
        <CinematicReveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-7 mb-12 border-b border-slate-200">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9A7A12] block">
              Portfólio Selecionado · Imperatriz - MA
            </span>
            <h2 className="font-editorial text-2xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#0B1220] leading-[1.12] text-balance">
              {personalizedSummary}
            </h2>
            <p className="text-sm text-slate-500 tabular-nums">
              {displayProperties.length}{' '}
              {displayProperties.length === 1 ? 'imóvel selecionado' : 'imóveis selecionados'} por aderência ao seu perfil.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setShowTechnicalFilters(!showTechnicalFilters)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white hover:bg-slate-50 text-xs font-semibold text-[#0B1220] border border-slate-300 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#C9A227]" />
              <span>{showTechnicalFilters ? 'Ocultar filtros' : 'Filtros'}</span>
            </button>
            <button
              onClick={() => navigate('/imoveis')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#0B1220] hover:bg-[#111B2E] text-white text-xs font-semibold transition-colors"
            >
              <span>Ver catálogo</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#EBD27B]" />
            </button>
          </div>
        </CinematicReveal>

        <AnimatePresence>
          {showTechnicalFilters && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: MOTION_EASE }}
              className="bg-white rounded-xl p-5 mb-8 border border-slate-200 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                <span>Refinamento rápido</span>
                <button
                  onClick={() => {
                    setTechPurpose('todos');
                    setTechType('todos');
                    setTechMinArea(0);
                  }}
                  className="text-slate-500 hover:text-[#0B1220] underline"
                >
                  Limpar
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <select
                  value={techPurpose}
                  onChange={(e) => setTechPurpose(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg bg-[#F7F8FA] border border-slate-300 text-xs text-[#0B1220] outline-none focus:border-[#C9A227]"
                >
                  <option value="todos">Todas as finalidades</option>
                  <option value="aluguel">Locação</option>
                  <option value="venda">Venda</option>
                  <option value="lancamento">Lançamentos</option>
                </select>

                <select
                  value={techType}
                  onChange={(e) => setTechType(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg bg-[#F7F8FA] border border-slate-300 text-xs text-[#0B1220] outline-none focus:border-[#C9A227]"
                >
                  <option value="todos">Todos os tipos</option>
                  {PROPERTY_TYPE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.pluralLabel}
                    </option>
                  ))}
                </select>

                <select
                  value={techMinArea}
                  onChange={(e) => setTechMinArea(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-lg bg-[#F7F8FA] border border-slate-300 text-xs text-[#0B1220] outline-none focus:border-[#C9A227]"
                >
                  <option value={0}>Qualquer metragem</option>
                  <option value={60}>A partir de 60 m²</option>
                  <option value={120}>A partir de 120 m²</option>
                  <option value={200}>A partir de 200 m²</option>
                  <option value={300}>A partir de 300 m²</option>
                </select>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {displayProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {displayProperties.map((item) => (
              <PropertyCard
                key={item.property.id}
                property={item.property}
                matchScore={item.score}
                badgeLabel={item.badgeLabel}
                matchReason={item.matchReason}
                onSelect={(slug) => navigate(`/imovel/${slug}`)}
                onOpenLeadModal={(p) => onOpenLeadModal(p, 'visita')}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center max-w-lg mx-auto space-y-4">
            <Home className="w-10 h-10 text-slate-400 mx-auto" />
            <h3 className="font-editorial text-xl font-bold text-[#0B1220]">
              Nenhuma opção corresponde aos filtros atuais
            </h3>
            <p className="text-sm text-slate-600">
              Restaure os filtros ou fale diretamente com Lucas Sarmento para uma seleção sob medida.
            </p>
            <button
              onClick={handleResetProfile}
              className="px-5 py-2.5 rounded-md bg-[#0B1220] text-[#EBD27B] font-semibold text-xs uppercase tracking-wider"
            >
              Ver todo o portfólio
            </button>
          </div>
        )}
      </section>

      <ArchitecturalDivider className="max-w-6xl mx-auto" />

      {/* 5. ASYMMETRIC BENTO GRID — IMPERATRIZ NEIGHBORHOODS */}
      <section className="py-20 bg-white bg-architectural-grid-light border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CinematicReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9A7A12] block">
                Mapa de Atuação · Imperatriz - MA
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#0B1220] leading-[1.12] text-balance">
                Os endereços mais procurados da cidade
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 max-w-sm">
              Clique em qualquer região para filtrar imediatamente as oportunidades selecionadas por Lucas Sarmento.
            </p>
          </CinematicReveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5" stagger={0.07}>
            {operatingRegions.map((item) => (
              <StaggerItem key={item.city} className={`${item.span}`}>
                <SpotlightSurface
                  spotColor="rgba(235, 210, 123, 0.22)"
                  className={`group relative rounded-2xl overflow-hidden bg-[#060B15] ${item.height} h-full border border-slate-200/60 hover:border-[#C9A227]/80 transition-all duration-500 shadow-sm hover:shadow-[0_24px_50px_-14px_rgba(6,11,21,0.38)]`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      handleUpdateProfile({ freeTextQuery: item.city.split(' ')[0] });
                      scrollToResults();
                    }}
                    className="relative w-full h-full flex flex-col justify-end text-left p-5 sm:p-7 cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={`${item.city} — Imperatriz - MA`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060B15]/95 via-[#060B15]/48 to-[#060B15]/12 pointer-events-none" />

                    <div className="relative z-10 space-y-1.5">
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#EBD27B] font-semibold block">
                        {item.kicker}
                      </span>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-editorial text-2xl sm:text-3xl font-bold text-white leading-tight">
                          {item.city}
                        </span>
                        <span className="w-9 h-9 rounded-full border border-white/25 bg-white/10 backdrop-blur-sm flex items-center justify-center text-[#EBD27B] shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:border-[#EBD27B]">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200/90 max-w-md leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </button>
                </SpotlightSurface>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. DARK OBSIDIAN DEVELOPMENTS BAND */}
      {developments.length > 0 && (
        <section className="relative film-grain py-24 bg-[#060B15] bg-architectural-grid text-white overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[380px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,162,39,0.14),transparent_68%)]"
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <CinematicReveal className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
              <div>
                <span className="text-[#EBD27B] text-xs uppercase tracking-[0.22em] font-semibold block mb-2">
                  Seleção em Imperatriz - MA
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.7rem] font-bold text-white leading-tight">
                  Empreendimentos em Destaque
                </h2>
              </div>
              <button
                onClick={() => navigate('/lancamentos')}
                className="hairline-glide inline-flex items-center gap-2 text-[#EBD27B] hover:text-white text-sm font-semibold self-start md:self-auto transition-colors"
              >
                <span>Ver todos</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </CinematicReveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {developments.slice(0, 2).map((dev, idx) => (
                <CinematicReveal key={dev.id} delay={idx * 0.1}>
                  <SpotlightSurface
                    spotColor="rgba(201, 162, 39, 0.16)"
                    className="rounded-2xl overflow-hidden border border-white/10 bg-[#0D1526]/90 flex flex-col justify-between group h-full hover:border-[#C9A227]/60 transition-colors duration-500"
                  >
                    <ArchitecturalAperture className="relative h-64 sm:h-80 bg-[#060B15]" delay={idx * 0.12}>
                      <img
                        src={dev.images?.[0] || LUCAS_ASSETS.housePergola}
                        alt={dev.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D1526] via-[#060B15]/25 to-transparent pointer-events-none" />
                      <span className="absolute bottom-4 left-6 text-xs text-slate-200 tracking-wide">
                        {dev.status === 'lancamento' ? 'Lançamento' : dev.status === 'em_obras' ? 'Em obras' : 'Pronto'} · {dev.neighborhood}, {dev.city}
                      </span>
                    </ArchitecturalAperture>

                    <div className="relative z-10 p-7 sm:p-8 space-y-4">
                      <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white group-hover:text-[#EBD27B] transition-colors">
                        {dev.name}
                      </h3>
                      <p className="text-sm text-slate-300 line-clamp-2 leading-relaxed">{dev.description}</p>
                      <p className="text-xs text-[#EBD27B] font-medium tracking-wide">{dev.typologies}</p>

                      <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                        <div className="tabular-nums">
                          <span className="text-[11px] text-slate-400 uppercase tracking-wider block">
                            {dev.maxPrice && dev.maxPrice > dev.minPrice ? 'Faixa de valores' : 'A partir de'}
                          </span>
                          <span className="font-editorial text-xl font-bold text-white">
                            {formatPriceBRL(dev.minPrice)}
                            {dev.maxPrice && dev.maxPrice > dev.minPrice ? ` até ${formatPriceBRL(dev.maxPrice)}` : ''}
                          </span>
                        </div>
                        <button
                          onClick={() => onOpenLeadModal(undefined, 'visita')}
                          className="btn-gold-shimmer px-5 py-3 rounded-md bg-gradient-to-r from-[#C9A227] via-[#DFC05B] to-[#C9A227] text-[#0B1220] font-bold text-xs uppercase tracking-wider transition-all hover:shadow-[0_6px_22px_-4px_rgba(201,162,39,0.5)]"
                        >
                          Solicitar apresentação
                        </button>
                      </div>
                    </div>
                  </SpotlightSurface>
                </CinematicReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. EDITORIAL BROKER PROFILE — LUCAS SARMENTO */}
      <section className="py-16 sm:py-24 bg-[#F7F8FA] overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 items-center">
            <CinematicReveal x={-22} y={0} className="lg:col-span-5 flex flex-col items-center">
              <div className="relative p-3 sm:p-4 max-w-full">
                {/* Delicate slow-rotating brass architectural compass ring */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-dashed border-[#C9A227]/45 animate-orbit-slow pointer-events-none"
                />
                <div className="relative w-56 h-56 min-[390px]:w-64 min-[390px]:h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border border-[#C9A227]/60 bg-[#0A1220] shadow-[0_28px_60px_-14px_rgba(6,11,21,0.38)]">
                  <img
                    src={settings.avatarUrl || LUCAS_ASSETS.portraitClean}
                    alt={settings.brokerName || 'Lucas Sarmento — Corretor de Imóveis'}
                    referrerPolicy="no-referrer"
                    loading="lazy"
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
              <div className="mt-6 text-center space-y-1">
                <span className="font-editorial text-2xl font-bold text-[#0B1220] block">
                  {settings.brokerName || 'Lucas Sarmento'}
                </span>
                <span className="text-xs uppercase tracking-[0.2em] text-[#9A7A12] font-semibold block">
                  {settings.creci || 'CRECI-MA 8.354'} · Imperatriz - MA
                </span>
                <span className="text-xs text-slate-500 block">
                  Fala com o seu &quot;Corretor&quot; · @lucassarmento_corretor
                </span>
              </div>
            </CinematicReveal>

            <CinematicReveal delay={0.1} className="lg:col-span-7 space-y-7">
              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9A7A12] block">
                  {settings.brokerName || 'Lucas Sarmento'} · {settings.creci || 'CRECI-MA 8.354'}
                </span>
                <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#0B1220] leading-[1.1] text-balance">
                  Atendimento completo em Imperatriz - MA
                </h2>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                {settings.aboutExperience}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {[
                  {
                    icon: ShieldCheck,
                    title: 'Aluguel e Administração',
                    desc: 'Gestão transparente para proprietários e inquilinos em Imperatriz.',
                  },
                  {
                    icon: Award,
                    title: 'Compra e Venda',
                    desc: 'Casas em condomínio fechado, apartamentos mobiliados e permutas.',
                  },
                  {
                    icon: Users,
                    title: 'Atendimento Direto',
                    desc: 'Fale diretamente com @lucassarmento_corretor sem burocracia.',
                  },
                  {
                    icon: TrendingUp,
                    title: 'Bairros Estratégicos',
                    desc: 'EcoPark 3, Três Poderes, Parque das Mansões e Jardim Tropical.',
                  },
                ].map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <SpotlightSurface
                      key={pillar.title}
                      spotColor="rgba(201, 162, 39, 0.1)"
                      className="flex items-start gap-3.5 p-5 rounded-xl bg-white border border-slate-200 hover:border-[#C9A227]/65 transition-all duration-300"
                    >
                      <Icon className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5 relative z-10" />
                      <div className="relative z-10">
                        <h4 className="text-sm font-semibold text-[#0B1220] mb-0.5">{pillar.title}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">{pillar.desc}</p>
                      </div>
                    </SpotlightSurface>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <MagneticCta>
                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-shimmer inline-flex items-center gap-2 bg-gradient-to-r from-[#C9A227] via-[#DFC05B] to-[#C9A227] text-[#0B1220] font-bold px-6 py-3.5 rounded-md text-xs uppercase tracking-wider transition-all hover:shadow-[0_8px_24px_-6px_rgba(201,162,39,0.55)]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp (99) 98200-0708</span>
                  </a>
                </MagneticCta>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 border border-slate-300 text-[#0B1220] font-semibold px-5 py-3.5 rounded-md text-xs uppercase tracking-wider transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>@lucassarmento_corretor</span>
                </a>
                <button
                  onClick={() => navigate('/sobre')}
                  className="hairline-glide px-4 py-3 text-[#0B1220] hover:text-[#9A7A12] text-xs uppercase tracking-wider font-semibold transition-colors"
                >
                  Conhecer mais →
                </button>
              </div>
            </CinematicReveal>
          </div>
        </div>
      </section>

      {/* 8. FINANCING SIMULATOR */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CinematicReveal>
            <FinancingSimulator />
          </CinematicReveal>
        </div>
      </section>

      {/* 9. FINAL OBSIDIAN CONVERSION BAND */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <CinematicReveal>
          <SpotlightSurface
            spotColor="rgba(201, 162, 39, 0.16)"
            className="relative film-grain bg-[#060B15] bg-architectural-grid rounded-2xl p-6 sm:p-14 text-white border border-white/10 shadow-[0_32px_70px_-20px_rgba(6,11,21,0.55)] flex flex-col lg:flex-row lg:items-center justify-between gap-8 sm:gap-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(201,162,39,0.2),transparent_68%)]"
            />
            <div className="relative z-10 space-y-3.5 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#EBD27B] block">
                Imperatriz - MA · {settings.creci || 'CRECI-MA 8.354'}
              </span>
              <h3 className="font-editorial text-3xl sm:text-5xl font-bold leading-[1.1] text-balance">
                Fala com o seu <span className="text-gold-gradient">&quot;Corretor&quot;</span>
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Aluguel • Venda • Compra • Administração em Imperatriz - MA. Atendimento ágil diretamente com Lucas Sarmento.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300 pt-2 tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#EBD27B]" />
                  (99) 98200-0708
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5 text-[#EBD27B]" />
                  bit.ly/Lucassarmentocorretor
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#EBD27B]" />
                  Imperatriz - MA
                </span>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap gap-3 shrink-0">
              <MagneticCta>
                <a
                  href={LUCAS_BIO_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-shimmer inline-flex items-center gap-2 bg-gradient-to-r from-[#C9A227] via-[#DFC05B] to-[#C9A227] text-[#0B1220] font-bold px-7 py-4 rounded-md text-xs uppercase tracking-wider transition-all hover:shadow-[0_10px_28px_-6px_rgba(201,162,39,0.55)]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chamar no WhatsApp</span>
                </a>
              </MagneticCta>
              <button
                onClick={() => navigate('/contato')}
                className="px-6 py-4 rounded-md border border-white/20 bg-white/5 hover:bg-white/15 text-white text-xs uppercase tracking-wider font-semibold transition-colors"
              >
                Ver contatos
              </button>
            </div>
          </SpotlightSurface>
        </CinematicReveal>
      </section>
    </div>
  );
};
