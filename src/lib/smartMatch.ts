import { Property, ClientProfile, SmartMatchResult } from '../types';

/**
 * Intelligent Client-Centric Matching Engine — Dan Araújo | Consultor Imobiliário
 * Tailored for Fortaleza - CE high-end real estate: Meireles, Beira-Mar, Aldeota,
 * Luciano Cavalcante, Cocó, and Eusébio.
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

  const wantsSeaView =
    normalizedQuery.includes('vista mar') ||
    normalizedQuery.includes('beira') ||
    normalizedQuery.includes('meireles') ||
    normalizedQuery.includes('praia') ||
    normalizedQuery.includes('orla');

  const wantsLaunch =
    normalizedQuery.includes('lancamento') ||
    normalizedQuery.includes('breve') ||
    normalizedQuery.includes('tonino') ||
    normalizedQuery.includes('studio') ||
    profile.negotiationType === 'lancamento';

  const wantsHouse =
    normalizedQuery.includes('casa') ||
    normalizedQuery.includes('condominio') ||
    normalizedQuery.includes('eusebio') ||
    normalizedQuery.includes('jardim') ||
    normalizedQuery.includes('familia');

  const wantsFinancing =
    normalizedQuery.includes('financiamento') ||
    normalizedQuery.includes('banco') ||
    normalizedQuery.includes('credito') ||
    normalizedQuery.includes('aprovacao');

  const isFamily =
    profile.lifeStage === 'familia' ||
    profile.peopleCount === 'familia' ||
    profile.peopleCount === '5+' ||
    normalizedQuery.includes('suite') ||
    normalizedQuery.includes('suites');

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

    if (wantsSeaView && (normalizedSearchable.includes('vista mar') || normalizedSearchable.includes('meireles') || normalizedSearchable.includes('beira-mar'))) {
      score += 22;
      highlights.push('Localização privilegiada próxima à Beira-Mar');
      reasons.push('vista mar e alta valorização em Fortaleza');
    }

    if (wantsLaunch && (p.negotiationType === 'lancamento' || normalizedSearchable.includes('lancamento'))) {
      score += 22;
      highlights.push('Condições especiais de lançamento');
      reasons.push('oportunidade de pré-lançamento exclusivo');
    }

    if (wantsHouse && p.propertyType === 'casa') {
      score += 20;
      highlights.push(`Casa de alto padrão em ${p.neighborhood}`);
      reasons.push('conforto e espaço para a família');
    }

    if (wantsFinancing && normalizedSearchable.includes('financi')) {
      score += 14;
      highlights.push('Aprovação de financiamento bancário');
    }

    if (isFamily && (p.bedrooms >= 3 || p.suites >= 2 || p.area >= 120)) {
      score += 16;
      highlights.push(`Planta ampla com ${p.bedrooms} dormitórios (${p.suites} suítes)`);
      reasons.push('espaço ideal para sua família');
    }

    if (isCoupleOrSolo && p.area <= 125) {
      score += 15;
      highlights.push('Planta prática e bem localizada em Fortaleza');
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
    } else if (p.neighborhood.toLowerCase().includes('meireles')) {
      matchReason = 'Apartamento vista mar no Meireles com alto potencial de valorização.';
    } else if (p.neighborhood.toLowerCase().includes('beira')) {
      matchReason = 'Breve lançamento exclusivo na Beira-Mar de Fortaleza (4 suítes).';
    } else {
      matchReason = `Imóvel selecionado em ${p.neighborhood}, ${p.city}, com atendimento de Dan Araújo (CRECI-CE 28075).`;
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

  let summary = 'Imóveis de alto padrão selecionados por Dan Araújo em Fortaleza.';
  if (wantsSeaView) {
    summary = 'Priorizamos imóveis exclusivos no Meireles e Beira-Mar com vista mar.';
  } else if (wantsLaunch) {
    summary = 'Destacamos os melhores breves lançamentos e oportunidades em Fortaleza.';
  } else if (wantsHouse) {
    summary = 'Selecionamos casas amplas e exclusivas em Fortaleza e Eusébio.';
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
