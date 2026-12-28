import { Property, ClientProfile, SmartMatchResult } from '../types';

/**
 * Intelligent Client-Centric Matching Engine — Lucas Sarmento | Corretor de Imóveis
 * Tailored for Imperatriz - MA: EcoPark 3, Três Poderes, Parque das Mansões, Jardim Tropical.
 */
export function calculateSmartMatches(
  properties: Property[],
  profile: ClientProfile
): {
  results: SmartMatchResult[];
  personalizedSummary: string;
} {
  const published = properties.filter((p) => p.published);
  if (published.length === 0) {
    return {
      results: [],
      personalizedSummary: 'Nenhum imóvel disponível no momento.',
    };
  }

  const query = (profile.freeTextQuery || '').toLowerCase().trim();
  const normalizedQuery = query.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const wantsCondo =
    normalizedQuery.includes('ecopark') ||
    normalizedQuery.includes('condominio') ||
    normalizedQuery.includes('seguranca') ||
    normalizedQuery.includes('fechado');

  const wantsFurnished =
    normalizedQuery.includes('mobiliado') ||
    normalizedQuery.includes('porteira') ||
    normalizedQuery.includes('exclusive') ||
    normalizedQuery.includes('tres poderes') ||
    normalizedQuery.includes('apartamento');

  const wantsLargeHouse =
    normalizedQuery.includes('parque') ||
    normalizedQuery.includes('mansoes') ||
    normalizedQuery.includes('grande') ||
    normalizedQuery.includes('carro') ||
    normalizedQuery.includes('lote') ||
    normalizedQuery.includes('permuta');

  const wantsRent =
    normalizedQuery.includes('alug') ||
    normalizedQuery.includes('locac') ||
    normalizedQuery.includes('river') ||
    profile.negotiationType === 'aluguel';

  const isFamily =
    profile.lifeStage === 'familia' ||
    profile.peopleCount === 'familia' ||
    profile.peopleCount === '5+' ||
    normalizedQuery.includes('filho') ||
    normalizedQuery.includes('suite') ||
    normalizedQuery.includes('quarto');

  const isCoupleOrSolo =
    profile.peopleCount === '1-2' ||
    profile.lifeStage === 'casal' ||
    profile.lifeStage === 'estudante' ||
    profile.lifeStage === 'jovem_profissional';

  const scoredList = published.map((p) => {
    let score = 72;
    const reasons: string[] = [];
    const highlights: string[] = [];

    const searchableText = `${p.title} ${p.description} ${p.propertyType} ${p.features.join(' ')} ${p.neighborhood} ${p.city} ${p.address || ''}`.toLowerCase();
    const normalizedSearchable = searchableText.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    if (normalizedQuery) {
      const words = normalizedQuery.split(/\s+/).filter((w) => w.length > 2);
      let matchCount = 0;
      for (const word of words) {
        if (normalizedSearchable.includes(word)) {
          matchCount++;
          score += 6;
        }
      }
      if (matchCount > 0) {
        reasons.push('alinhado diretamente ao que você descreveu');
      }
    }

    if (wantsCondo && (normalizedSearchable.includes('ecopark') || normalizedSearchable.includes('condominio') || normalizedSearchable.includes('seguranca'))) {
      score += 22;
      highlights.push('Condomínio fechado com segurança 24h');
      reasons.push('segurança e conforto em condomínio fechado');
    }

    if (wantsFurnished && (normalizedSearchable.includes('mobiliado') || normalizedSearchable.includes('porteira') || normalizedSearchable.includes('tres poderes'))) {
      score += 22;
      highlights.push('Apartamento mobiliado porteira fechada');
      reasons.push('praticidade para entrar e morar no Três Poderes');
    }

    if (wantsLargeHouse && (normalizedSearchable.includes('parque das mansoes') || normalizedSearchable.includes('carro') || normalizedSearchable.includes('lote'))) {
      score += 22;
      highlights.push('Aceita carro e lote na negociação');
      reasons.push('amplo espaço e facilidade na negociação');
    }

    if (wantsRent && p.negotiationType === 'aluguel') {
      score += 20;
      highlights.push('Disponível para locação imediata');
    }

    if (isFamily && (p.bedrooms >= 3 || p.suites >= 2 || p.area >= 180)) {
      score += 16;
      highlights.push(`Espaço ideal: ${p.bedrooms} quartos (${p.suites} suítes)`);
      reasons.push('amplitude ideal para toda a família');
    }

    if (isCoupleOrSolo && p.propertyType === 'apartamento') {
      score += 15;
      highlights.push('Planta prática em excelente localização');
    }

    if (profile.maxBudget && profile.maxBudget > 0) {
      if (p.price <= profile.maxBudget) score += 10;
      else if (p.price <= profile.maxBudget * 1.15) score += 3;
      else score -= 14;
    }

    if (profile.preferredRegion && profile.preferredRegion.trim()) {
      const reg = profile.preferredRegion.toLowerCase().trim();
      if (p.neighborhood.toLowerCase().includes(reg) || p.city.toLowerCase().includes(reg)) {
        score += 20;
        highlights.push(`Localizado em ${p.neighborhood}, ${p.city}`);
      }
    }

    if (profile.negotiationType && profile.negotiationType !== 'todos') {
      if (p.negotiationType === profile.negotiationType) score += 10;
      else score -= 18;
    }

    const finalScore = Math.min(99, Math.max(58, Math.round(score)));

    let matchReason = '';
    if (reasons.length > 0) {
      matchReason = reasons.slice(0, 2).join(' e ') + '.';
    } else if (p.neighborhood.toLowerCase().includes('ecopark')) {
      matchReason = 'Casa espaçosa no Condomínio EcoPark 3 com segurança 24h.';
    } else if (p.neighborhood.toLowerCase().includes('poderes')) {
      matchReason = 'Apartamento mobiliado porteira fechada no bairro Três Poderes.';
    } else {
      matchReason = `Imóvel selecionado em ${p.neighborhood}, ${p.city}, com atendimento de Lucas Sarmento (CRECI-MA 8.354).`;
    }

    let badgeLabel = 'Compatível';
    if (finalScore >= 94) badgeLabel = `${finalScore}% Alta aderência`;
    else if (finalScore >= 85) badgeLabel = `${finalScore}% Recomendado`;
    else badgeLabel = `${finalScore}% Aderente`;

    return {
      property: p,
      score: finalScore,
      matchReason,
      badgeLabel,
      keyHighlights: highlights.slice(0, 3),
    };
  });

  scoredList.sort((a, b) => b.score - a.score);

  let summary = 'Imóveis selecionados por Lucas Sarmento em Imperatriz - MA.';
  if (wantsCondo) {
    summary = 'Priorizamos casas em condomínio fechado com segurança 24h no EcoPark 3.';
  } else if (wantsFurnished) {
    summary = 'Destacamos apartamentos mobiliados e práticos no bairro Três Poderes.';
  } else if (wantsLargeHouse) {
    summary = 'Selecionamos casas amplas no Parque das Mansões com facilidade de permuta.';
  } else if (query) {
    summary = `Resultados ordenados por afinidade para "${profile.freeTextQuery}".`;
  }

  return {
    results: scoredList,
    personalizedSummary: summary,
  };
}

export async function fetchAiSmartMatch(
  query: string,
  profile: ClientProfile,
  properties: Property[]
): Promise<{
  personalizedSummary: string;
  scoredPropertyIds: { id: string; score: number; customReason: string }[];
} | null> {
  try {
    const res = await fetch('/api/smart-match', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, profile, properties }),
    });

    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.warn('AI smart-match endpoint unreachable, using client heuristic engine:', err);
    return null;
  }
}
