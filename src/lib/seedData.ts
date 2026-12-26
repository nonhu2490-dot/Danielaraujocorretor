import { Property, Development, LandingPage, SiteSettings } from '../types';

export const DAN_INSTAGRAM_URL =
  'https://www.instagram.com/danmorei.13?gwpx=ZWdva3dzdHppcjg0';

export const DAN_WHATSAPP_SHORTLINK = 'https://wa.me/message/ZZYFX5FQBRDZM1';

export const DAN_LOGO_URL = '/dan-logo.svg';

/**
 * Stable, unhashed public asset paths copied verbatim to dist/ on every Vite/Vercel build.
 * Guarantees 100% consistent image URLs across AI Studio, Vercel deploys, Firestore, and localStorage.
 */
const danAvatarCircle = '/images/dan/dan_avatar_circle.png';
const danPortraitClean = '/images/dan/dan_portrait_clean.jpg';
const danBrandCard = '/images/dan/dan_brand_card.jpg';
const danMeirelesVistamar = '/images/dan/dan_meireles_vistamar.jpg';
const danBeiramarTower = '/images/dan/dan_beiramar_tower.jpg';
const danToninoLobby = '/images/dan/dan_tonino_lobby.jpg';
const danLivingLuxury = '/images/dan/dan_living_luxury.jpg';
const danDiningHammock = '/images/dan/dan_dining_hammock.jpg';
const danAptSeaview = '/images/dan/dan_apt_seaview.jpg';
const danOpenLiving = '/images/dan/dan_open_living.jpg';
const danResortPool = '/images/dan/dan_resort_pool.jpg';
const danRooftopPool = '/images/dan/dan_rooftop_pool.jpg';
const danGlassBuilding = '/images/dan/dan_glass_building.jpg';
const danCoastalTower = '/images/dan/dan_coastal_tower.jpg';
const danConnectLobby = '/images/dan/dan_connect_lobby.jpg';
const danTowerFortaleza = '/images/dan/dan_tower_fortaleza.jpg';

export const DAN_ASSETS = {
  logo: DAN_LOGO_URL,
  avatarCircle: danAvatarCircle,
  portraitClean: danPortraitClean,
  brandCard: danBrandCard,
  meirelesVistamar: danMeirelesVistamar,
  beiramarTower: danBeiramarTower,
  toninoLobby: danToninoLobby,
  livingLuxury: danLivingLuxury,
  diningHammock: danDiningHammock,
  aptSeaview: danAptSeaview,
  openLiving: danOpenLiving,
  resortPool: danResortPool,
  rooftopPool: danRooftopPool,
  glassBuilding: danGlassBuilding,
  coastalTower: danCoastalTower,
  connectLobby: danConnectLobby,
  towerFortaleza: danTowerFortaleza,
};

const KNOWN_DAN_FILES: Record<string, string> = {
  dan_avatar_circle: danAvatarCircle,
  dan_portrait_clean: danPortraitClean,
  dan_brand_card: danBrandCard,
  dan_meireles_vistamar: danMeirelesVistamar,
  dan_beiramar_tower: danBeiramarTower,
  dan_tonino_lobby: danToninoLobby,
  dan_living_luxury: danLivingLuxury,
  dan_dining_hammock: danDiningHammock,
  dan_apt_seaview: danAptSeaview,
  dan_open_living: danOpenLiving,
  dan_resort_pool: danResortPool,
  dan_rooftop_pool: danRooftopPool,
  dan_glass_building: danGlassBuilding,
  dan_coastal_tower: danCoastalTower,
  dan_connect_lobby: danConnectLobby,
  dan_tower_fortaleza: danTowerFortaleza,
};

/**
 * Normalizes stale Vite-hashed local URLs or legacy broker local paths to permanent /images/dan/* URLs.
 * Never alters external HTTPS URLs (such as Vercel Blob uploads) or data URIs.
 */
export function normalizeDanAssetUrl(
  url: string | undefined | null,
  fallback: string = danMeirelesVistamar
): string {
  const trimmed = (url || '').trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:')) {
    return trimmed;
  }
  if (trimmed.startsWith('/images/dan/') || trimmed === DAN_LOGO_URL) {
    return trimmed;
  }
  if (trimmed.includes('lucas-logo') || trimmed.includes('goldville_logo')) {
    return DAN_LOGO_URL;
  }
  for (const [key, permanentPath] of Object.entries(KNOWN_DAN_FILES)) {
    if (trimmed.includes(key)) {
      return permanentPath;
    }
  }
  if (
    trimmed.startsWith('/assets/') ||
    trimmed.startsWith('/images/lucas/') ||
    trimmed.includes('/src/assets/') ||
    trimmed.includes('lucas_') ||
    trimmed.includes('broker_edson') ||
    trimmed.includes('hero_industrial') ||
    trimmed.includes('hero_logistics') ||
    trimmed.includes('property_corporate') ||
    trimmed.includes('property_industrial')
  ) {
    return fallback;
  }
  return trimmed;
}

/** Prefix used strictly for initial showcase properties that vanish automatically when the user adds their first real property. */
export const DEMO_PROPERTY_PREFIX = 'demo-dan-';

export function isDemoShowcaseProperty(p: Pick<Property, 'id'>): boolean {
  if (!p?.id) return false;
  return (
    p.id.startsWith(DEMO_PROPERTY_PREFIX) ||
    p.id.startsWith('demo-lucas-') ||
    p.id.startsWith('prop-dan-') ||
    p.id.startsWith('prop-goldville-') ||
    p.id.startsWith('prop-savio-')
  );
}

export const initialSiteSettings: SiteSettings = {
  id: 'global',
  brokerName: 'Dan Araújo',
  commercialName: 'Dan Araújo',
  creci: 'CRECI-CE 28075',
  phone: '(85) 9669-9347',
  whatsapp: '558596699347',
  email: '',
  address: 'Fortaleza - CE · Meireles, Beira-Mar, Aldeota, Luciano Cavalcante e Eusébio',
  instagramUrl: DAN_INSTAGRAM_URL,
  facebookUrl: '',
  linkedinUrl: '',
  youtubeUrl: '',
  bio: 'Dan Araújo (CRECI-CE 28075) é Especialista Avaliador de Imóveis e Corretor de Imóveis de Alto Padrão em Fortaleza - CE. Associado a @moreira_freitas.imoveis e CEO @escudodigit. Atendimento 24 horas com foco em imóveis exclusivos e aprovação de financiamento bancário.',
  aboutExperience:
    'Especialista em imóveis exclusivos de alto padrão em Fortaleza e Região Metropolitana — Meireles, Beira-Mar, Aldeota, Luciano Cavalcante, Cocó e Eusébio. Avaliação especializada de imóveis, consultoria para compra, venda e lançamentos, e assessoria completa para aprovação do seu financiamento bancário.',
  heroTitle: 'Imóveis de Alto Padrão e Exclusivos em Fortaleza',
  heroSubtitle:
    'Conectando pessoas aos melhores negócios no Meireles, Beira-Mar, Aldeota, Luciano Cavalcante e Eusébio — com avaliação especializada e aprovação de financiamento bancário.',
  heroBadge: 'CRECI-CE 28075 · Fortaleza - CE',
  primaryColor: '#C9A227',
  avatarUrl: danPortraitClean,
  logoUrl: DAN_LOGO_URL,
  confirmationNotice: 'Dan Araújo · @danmorei.13 · Aberta 24 horas',
  updatedAt: new Date().toISOString(),
};

/**
 * 3 Complete Showcase Properties (based on real Fortaleza - CE listings visible on @danmorei.13).
 * Automatically disappear from the catalog and admin panel the moment the user registers their first real property.
 */
export const initialProperties: Property[] = [
  {
    id: 'demo-dan-meireles-vistamar',
    title: 'Apartamento Vista Mar no Meireles — Alto Padrão',
    slug: 'apartamento-vista-mar-meireles-fortaleza',
    code: 'DA-101',
    price: 1090000,
    condoFee: 0,
    iptu: 0,
    negotiationType: 'venda',
    propertyType: 'apartamento',
    neighborhood: 'Meireles',
    city: 'Fortaleza',
    state: 'CE',
    address: 'Bairro Meireles, Fortaleza - CE',
    area: 120,
    builtArea: 120,
    bedrooms: 3,
    suites: 3,
    bathrooms: 4,
    parkingSpots: 2,
    description:
      'Apartamento de alto padrão com vista mar no Meireles, um dos bairros mais valorizados e desejados de Fortaleza - CE.\n\nAmbientes amplos, iluminados e ventilados naturalmente, com sala de estar e jantar integradas à varanda com vista livre, projeto luminotécnico em gesso, acabamento sofisticado e excelente planta para moradia ou investimento patrimonial.\n\nAssessoria direta com Dan Araújo (CRECI-CE 28075) — especialista avaliador e aprovação do seu financiamento bancário.',
    features: [
      'Vista mar definitiva no Meireles',
      'Ambientes integrados com varanda',
      'Projeto luminotécnico em LED',
      'Localização nobre próxima à Beira-Mar',
      'Apoio completo no financiamento bancário',
      'Atendimento 24 horas com Dan Araújo',
    ],
    featured: true,
    published: true,
    mainImage: danMeirelesVistamar,
    gallery: [danMeirelesVistamar, danDiningHammock, danAptSeaview, danOpenLiving],
    videoUrl: '',
    attachments: [],
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: 'demo-dan-beiramar-221',
    title: 'Breve Lançamento Beira-Mar — 221 m² (04 Suítes)',
    slug: 'breve-lancamento-beira-mar-221m2-fortaleza',
    code: 'DA-102',
    price: 3850000,
    condoFee: 0,
    iptu: 0,
    negotiationType: 'lancamento',
    propertyType: 'apartamento',
    neighborhood: 'Beira-Mar',
    city: 'Fortaleza',
    state: 'CE',
    address: 'Orla da Av. Beira-Mar, Fortaleza - CE',
    area: 221,
    builtArea: 221,
    bedrooms: 4,
    suites: 4,
    bathrooms: 5,
    parkingSpots: 3,
    description:
      'Breve lançamento exclusivo na Beira-Mar de Fortaleza com 221 m² privativos e 04 suítes espaçosas.\n\nArquitetura icônica de linhas curvas e fachada em vidro, área de lazer estilo resort com piscina com vista panorâmica, living de alto padrão e localização estratégica frente mar. Condições especiais de pré-lançamento (valor de referência demonstrativo — consulte tabela atualizada).\n\nAtendimento reservado diretamente com Dan Araújo (@danmorei.13, CRECI-CE 28075).',
    features: [
      '221 m² privativos com 04 suítes',
      'Localização privilegiada na Beira-Mar',
      'Arquitetura contemporânea de alto padrão',
      'Piscina e área de lazer completa',
      '3 vagas de garagem',
      'Condições exclusivas de breve lançamento',
    ],
    featured: true,
    published: true,
    mainImage: danBeiramarTower,
    gallery: [danBeiramarTower, danLivingLuxury, danRooftopPool, danCoastalTower],
    videoUrl: '',
    attachments: [],
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
  },
  {
    id: 'demo-dan-piazza-luciano',
    title: 'Residencial Piazza — Luciano Cavalcante',
    slug: 'residencial-piazza-luciano-cavalcante-fortaleza',
    code: 'DA-103',
    price: 576426.57,
    condoFee: 0,
    iptu: 0,
    negotiationType: 'venda',
    propertyType: 'apartamento',
    neighborhood: 'Luciano Cavalcante',
    city: 'Fortaleza',
    state: 'CE',
    address: 'Bairro Luciano Cavalcante, Fortaleza - CE',
    area: 78,
    builtArea: 78,
    bedrooms: 3,
    suites: 2,
    bathrooms: 3,
    parkingSpots: 2,
    description:
      'Excelente oportunidade no Residencial Piazza, no bairro Luciano Cavalcante em Fortaleza - CE — região em constante valorização com fácil acesso aos principais eixos da cidade.\n\nCondomínio moderno com lazer completo, piscina, fachada contemporânea e planta inteligente ideal para famílias e investidores. Aproveite a consultoria completa de avaliação e aprovação bancária.\n\nFale diretamente com Dan Araújo (CRECI-CE 28075) pelo WhatsApp (85) 9669-9347.',
    features: [
      'Localização estratégica no Luciano Cavalcante',
      'Área de lazer com piscina estilo resort',
      'Planta funcional e bem ventilada',
      'Alto potencial de valorização',
      'Aceita financiamento bancário',
      'Assessoria completa de crédito',
    ],
    featured: true,
    published: true,
    mainImage: danGlassBuilding,
    gallery: [danGlassBuilding, danResortPool, danTowerFortaleza, danOpenLiving],
    videoUrl: '',
    attachments: [],
    createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
  },
];

export const initialDevelopments: Development[] = [
  {
    id: 'demo-dev-dan-beiramar',
    name: 'Breve Lançamento Beira-Mar — 221 m²',
    slug: 'breve-lancamento-beira-mar-221',
    developer: 'Curadoria Exclusiva Dan Araújo',
    status: 'lancamento',
    minPrice: 3850000,
    maxPrice: 0,
    typologies: 'Unidades de 221 m² privativos com 04 suítes',
    city: 'Fortaleza',
    state: 'CE',
    neighborhood: 'Beira-Mar',
    description:
      'Breve lançamento exclusivo na Beira-Mar de Fortaleza com arquitetura contemporânea, fachada de vidro e lazer de alto padrão.',
    deliveryDate: 'Consulte cronograma',
    images: [danBeiramarTower, danLivingLuxury, danRooftopPool],
    features: [
      '04 suítes amplas (221 m²)',
      'Fachada icônica na Beira-Mar',
      'Lazer completo estilo resort',
      'Atendimento reservado com Dan Araújo',
    ],
    featured: true,
    published: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'demo-dev-dan-tonino',
    name: 'Business Studios Tonino Lamborghini',
    slug: 'business-studios-tonino-lamborghini-fortaleza',
    developer: 'Seleção Dan Araújo',
    status: 'lancamento',
    minPrice: 950000,
    maxPrice: 0,
    typologies: 'Studios de grife internacional em Fortaleza',
    city: 'Fortaleza',
    state: 'CE',
    neighborhood: 'Meireles',
    description:
      'Empreendimento assinado de alto padrão com lobby de design exclusivo e forte atratividade para investimento em Fortaleza.',
    deliveryDate: 'Consulte cronograma',
    images: [danToninoLobby, danConnectLobby, danGlassBuilding],
    features: [
      'Lobby assinado Tonino Lamborghini',
      'Localização estratégica em Fortaleza',
      'Alto padrão construtivo',
      'Consultoria direta com Dan Araújo',
    ],
    featured: true,
    published: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
  },
];

export const initialLandingPages: LandingPage[] = [
  {
    id: 'demo-lp-dan-meireles',
    title: 'Apartamento Vista Mar no Meireles — R$ 1.090.000',
    slug: 'apartamento-vista-mar-meireles',
    headline: 'Vista Mar Exclusiva no Meireles',
    subheadline:
      'Apartamento de alto padrão em Fortaleza - CE com assessoria completa de financiamento bancário diretamente com Dan Araújo (CRECI-CE 28075).',
    targetType: 'property',
    targetId: 'demo-dan-meireles-vistamar',
    bannerImage: danMeirelesVistamar,
    gallery: [danMeirelesVistamar, danDiningHammock, danAptSeaview, danOpenLiving],
    highlights: [
      'Localização nobre no Meireles',
      'Vista mar e acabamento sofisticado',
      'Aprovação de financiamento bancário',
      'Atendimento 24h: (85) 9669-9347',
    ],
    published: true,
    viewsCount: 0,
    leadsCount: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
