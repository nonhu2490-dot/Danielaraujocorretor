import React, { useState } from 'react';
import { Property, PROPERTY_TYPE_LABELS } from '../types';
import { formatPriceBRL } from '../lib/format';
import { useSettings } from '../contexts/SettingsContext';
import { Bed, Bath, Car, Maximize2, MapPin, MessageCircle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { trackEvent } from '../lib/analytics';
import { LUCAS_ASSETS } from '../lib/seedData';
import {
  MOTION_EASE,
  MOTION_VIEWPORT,
  DepthTiltCard,
  SpotlightSurface,
} from './motion/CinematicMotion';

interface PropertyCardProps {
  property: Property;
  onSelect: (slug: string) => void;
  onOpenLeadModal?: (property: Property) => void;
  matchScore?: number;
  matchReason?: string;
  badgeLabel?: string;
  keyHighlights?: string[];
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onSelect,
  matchScore,
  matchReason,
  badgeLabel,
}) => {
  const { settings } = useSettings();
  const [imgError, setImgError] = useState(false);

  const formatPrice = (val: number, type: Property['negotiationType']) => {
    const formatted = formatPriceBRL(val);
    return type === 'aluguel' ? `${formatted} /mês` : formatted;
  };

  const cleanWhatsapp = (settings.whatsapp || '5599982000708').replace(/\D/g, '');
  const directWhatsappText = `Olá, Lucas Sarmento! Gostaria de informações sobre "${property.title}" (Cód: ${property.code}) no seu site.`;
  const whatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(directWhatsappText)}`;

  const handleCardClick = () => {
    trackEvent('property_view', {
      targetId: property.id,
      targetTitle: property.title,
    });
    onSelect(property.slug);
  };

  const typeLabel = PROPERTY_TYPE_LABELS[property.propertyType] || property.propertyType;
  const negLabel =
    property.negotiationType === 'venda'
      ? 'Venda'
      : property.negotiationType === 'aluguel'
      ? 'Locação'
      : 'Lançamento';

  const imgSrc = !imgError && property.mainImage ? property.mainImage : LUCAS_ASSETS.housePergola;
  const secondaryImg = (property.gallery || []).find((g) => g && g !== imgSrc);
  const totalPhotos = Array.from(new Set([property.mainImage, ...(property.gallery || [])].filter(Boolean))).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{ duration: 0.62, ease: MOTION_EASE }}
      className="h-full"
    >
      <DepthTiltCard maxTilt={3.2} className="h-full">
        <SpotlightSurface
          spotColor="rgba(201, 162, 39, 0.11)"
          className="group relative bg-white rounded-xl overflow-hidden border border-slate-200/90 hover:border-[#C9A227]/80 hover:shadow-[0_24px_48px_-14px_rgba(11,18,32,0.18)] transition-all duration-500 flex flex-col h-full"
        >
          {/* Visual container with smooth secondary photo peek on hover */}
          <div
            onClick={handleCardClick}
            className="relative aspect-[16/10] overflow-hidden bg-[#0B1220] cursor-pointer"
          >
            <img
              src={imgSrc}
              alt={property.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
              decoding="async"
            />

            {secondaryImg && (
              <img
                src={secondaryImg}
                alt={`${property.title} — vista interna`}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-100"
              />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-[#060B15]/92 via-[#060B15]/20 to-transparent pointer-events-none" />

            {/* Subtle top photo count metadata */}
            {totalPhotos > 1 && (
              <span className="absolute top-3.5 right-4 text-[11px] font-medium text-white/90 tracking-wider tabular-nums drop-shadow-sm">
                1 / {totalPhotos} fotos
              </span>
            )}

            {/* Price & code anchored cleanly on image bottom */}
            <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between text-white">
              <div>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#EBD27B] block font-medium">
                  {property.negotiationType === 'aluguel' ? 'Locação' : 'Venda'}
                </span>
                <span className="text-xl sm:text-2xl font-bold font-editorial tracking-tight tabular-nums leading-tight">
                  {formatPrice(property.price, property.negotiationType)}
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-200/90 tabular-nums">
                {property.code}
              </span>
            </div>
          </div>

          {/* Content body — zero-pill static metadata */}
          <div className="relative z-10 p-5 flex flex-col flex-1 justify-between space-y-4">
            <div className="space-y-2.5">
              <div className="text-[11px] uppercase tracking-[0.14em] text-slate-500 font-semibold flex items-center gap-1.5 flex-wrap">
                <span className="text-[#9A7A12]">{typeLabel}</span>
                <span className="text-slate-300">·</span>
                <span>{negLabel}</span>
                {matchScore && matchScore > 0 && (
                  <>
                    <span className="text-slate-300">·</span>
                    <span className="text-[#0B1220] tabular-nums">{badgeLabel || `${matchScore}% aderente`}</span>
                  </>
                )}
              </div>

              <h3
                onClick={handleCardClick}
                className="text-lg font-bold text-[#0B1220] group-hover:text-[#9A7A12] transition-colors cursor-pointer font-editorial line-clamp-2 leading-snug"
              >
                {property.title}
              </h3>

              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <MapPin className="w-3.5 h-3.5 text-[#C9A227] shrink-0" />
                <span className="truncate">
                  {property.neighborhood}, {property.city} - {property.state || 'MA'}
                </span>
              </div>

              {matchReason && (
                <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                  {matchReason}
                </p>
              )}

              {/* Clean unboxed spec strip with · separators */}
              <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1 text-xs text-slate-600 pt-2 border-t border-slate-100 tabular-nums">
                <span className="inline-flex items-center gap-1">
                  <Maximize2 className="w-3.5 h-3.5 text-slate-400" />
                  <strong className="font-semibold text-[#0B1220]">
                    {Number(property.area || 0).toLocaleString('pt-BR')} m²
                  </strong>
                </span>
                {property.builtArea && property.builtArea > 0 && property.builtArea !== property.area && (
                  <>
                    <span className="text-slate-300">·</span>
                    <span>{Number(property.builtArea).toLocaleString('pt-BR')} m² constr.</span>
                  </>
                )}
                {property.bedrooms > 0 && (
                  <>
                    <span className="text-slate-300">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Bed className="w-3.5 h-3.5 text-slate-400" />
                      {property.bedrooms} {property.bedrooms === 1 ? 'quarto' : 'quartos'}
                    </span>
                  </>
                )}
                {property.bathrooms > 0 && (
                  <>
                    <span className="text-slate-300">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Bath className="w-3.5 h-3.5 text-slate-400" />
                      {property.bathrooms} banh.
                    </span>
                  </>
                )}
                {property.parkingSpots > 0 && (
                  <>
                    <span className="text-slate-300">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Car className="w-3.5 h-3.5 text-slate-400" />
                      {property.parkingSpots} {property.parkingSpots === 1 ? 'vaga' : 'vagas'}
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-100 mt-auto">
              <button
                onClick={handleCardClick}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-semibold text-[#0B1220] bg-slate-100 hover:bg-[#0B1220] hover:text-white rounded-md transition-all duration-200 group/btn"
              >
                <span>Ver detalhes</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { targetId: property.id, targetTitle: property.title })}
                className="btn-gold-shimmer flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-bold text-[#0B1220] bg-gradient-to-r from-[#C9A227] via-[#DFC05B] to-[#C9A227] rounded-md transition-all duration-200"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Fine bottom architectural hairline reveal on hover */}
          <div
            aria-hidden="true"
            className="h-[2px] w-full bg-gradient-to-r from-[#9A7A12] via-[#F1DC92] to-[#C9A227] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"
          />
        </SpotlightSurface>
      </DepthTiltCard>
    </motion.div>
  );
};
