import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  type HTMLMotionProps,
} from 'motion/react';

/**
 * Extreme architectural motion & interaction suite for Lucas Sarmento | Corretor de Imóveis.
 * Compositor-only (transform, opacity, filter, clip-path) with smooth deceleration curves.
 * Honors <MotionConfig reducedMotion="user"> at the app root.
 */

export const MOTION_EASE = [0.16, 1, 0.3, 1] as const;
export const MOTION_EASE_SOFT = [0.22, 1, 0.36, 1] as const;
export const MOTION_VIEWPORT = { once: true, amount: 0.14 } as const;

/**
 * Hairline brushed-gold scroll progress indicator pinned to the top viewport edge.
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left pointer-events-none bg-gradient-to-r from-[#9A7A12] via-[#F1DC92] to-[#C9A227]"
      style={{ scaleX }}
    />
  );
};

interface CinematicRevealProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  scale?: number;
  className?: string;
}

/**
 * Smooth editorial reveal on scroll entry using compositor-only transform + opacity.
 */
export const CinematicReveal: React.FC<CinematicRevealProps> = ({
  children,
  delay = 0,
  duration = 0.74,
  y = 26,
  x = 0,
  scale = 1,
  className = '',
  ...props
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={MOTION_VIEWPORT}
      transition={{ duration, delay, ease: MOTION_EASE }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

interface ArchitecturalApertureProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Cinema-lens clip-path curtain reveal with subtle inner settle scale for marquee photography.
 */
export const ArchitecturalAperture: React.FC<ArchitecturalApertureProps> = ({
  children,
  className = '',
  delay = 0.05,
  immediate = false,
}) => {
  return (
    <motion.div
      initial={{ clipPath: 'inset(7% 0% 7% 0%)', opacity: 0.2 }}
      {...(immediate
        ? { animate: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 } }
        : {
            whileInView: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 },
            viewport: MOTION_VIEWPORT,
          })}
      transition={{ duration: 0.92, delay, ease: MOTION_EASE }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ scale: 1.09 }}
        {...(immediate
          ? { animate: { scale: 1 } }
          : { whileInView: { scale: 1 }, viewport: MOTION_VIEWPORT })}
        transition={{ duration: 1.15, delay, ease: MOTION_EASE }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

interface EditorialTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  immediate?: boolean;
}

/**
 * Masked line/word reveal inspired by architectural editorial titles.
 */
export const EditorialTextReveal: React.FC<EditorialTextRevealProps> = ({
  text,
  className = '',
  delay = 0.05,
  stagger = 0.042,
  as = 'h1',
  immediate = false,
}) => {
  const words = text.split(' ');
  const Component = motion[as] as typeof motion.h1;

  return (
    <Component
      className={className}
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: MOTION_VIEWPORT })}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
    >
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 pb-[0.06em] -mb-[0.06em]"
        >
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: { y: '110%', opacity: 0 },
              visible: {
                y: '0%',
                opacity: 1,
                transition: { duration: 0.72, ease: MOTION_EASE },
              },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Component>
  );
};

interface ParallaxMediaProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  offset?: number;
  scaleRange?: [number, number];
}

/**
 * Scroll-linked vertical parallax & subtle depth zoom wrapper for hero and showcase photography.
 */
export const ParallaxMedia: React.FC<ParallaxMediaProps> = ({
  children,
  className = '',
  innerClassName = '',
  offset = 44,
  scaleRange = [1.07, 1.0],
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ y, scale }}
        className={`w-full h-full will-change-transform ${innerClassName}`}
      >
        {children}
      </motion.div>
    </div>
  );
};

interface ArchitecturalDividerProps {
  className?: string;
  tone?: 'gold' | 'slate';
}

/**
 * Architectural gold/slate hairline that drafts outward from center on scroll entry.
 */
export const ArchitecturalDivider: React.FC<ArchitecturalDividerProps> = ({
  className = '',
  tone = 'gold',
}) => {
  const colorClass =
    tone === 'gold'
      ? 'bg-gradient-to-r from-transparent via-[#C9A227]/75 to-transparent'
      : 'bg-gradient-to-r from-transparent via-slate-300 to-transparent';

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={MOTION_VIEWPORT}
      transition={{ duration: 0.92, ease: MOTION_EASE }}
      className={`h-px w-full origin-center ${colorClass} ${className}`}
    />
  );
};

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}

export const StaggerGrid: React.FC<StaggerGridProps> = ({
  children,
  className = '',
  stagger = 0.08,
  delay = 0.04,
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 24 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.65, ease: MOTION_EASE },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

interface MagneticCtaProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Tactile desktop-only magnetic spring container for primary CTAs.
 */
export const MagneticCta: React.FC<MagneticCtaProps> = ({
  children,
  className = 'inline-block',
  strength = 0.22,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setPos({
      x: (e.clientX - cx) * strength,
      y: (e.clientY - cy) * strength,
    });
  };

  const handleMouseLeave = () => {
    setPos({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 280, damping: 20, mass: 0.45 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface SpotlightSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotColor?: string;
}

/**
 * Zero-re-render cursor-tracking champagne-gold radial spotlight surface.
 */
export const SpotlightSurface: React.FC<SpotlightSurfaceProps> = ({
  children,
  className = '',
  spotColor = 'rgba(201, 162, 39, 0.14)',
  style,
  onMouseMove,
  ...props
}) => {
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
    if (onMouseMove) onMouseMove(e);
  };

  return (
    <div
      onMouseMove={handleMove}
      style={{ '--spot-color': spotColor, ...style } as React.CSSProperties}
      className={`spotlight-card ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

interface DepthTiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Subtle spring-physics 3D perspective card for showcase imagery & luxury property cards.
 * Uses MotionValues directly for silky 60fps updates with zero React re-renders.
 */
export const DepthTiltCard: React.FC<DepthTiltCardProps> = ({
  children,
  className = '',
  maxTilt = 4.2,
}) => {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothX = useSpring(rotateX, { stiffness: 260, damping: 26, mass: 0.5 });
  const smoothY = useSpring(rotateY, { stiffness: 260, damping: 26, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * maxTilt * 2);
    rotateY.set(px * maxTilt * 2);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className={className}>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: smoothX,
          rotateY: smoothY,
          transformStyle: 'preserve-3d',
        }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};

interface MarqueeStripProps {
  items: string[];
  className?: string;
}

/**
 * Infinite silky horizontal architectural ribbon that pauses cleanly on hover.
 */
export const MarqueeStrip: React.FC<MarqueeStripProps> = ({ items, className = '' }) => {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-label="Regiões e serviços de atuação"
      className={`marquee-wrapper w-full overflow-hidden border-y border-[#1E293B] bg-[#060B15] text-slate-200 select-none ${className}`}
    >
      <div className="animate-marquee py-4 items-center gap-10">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-10 text-xs sm:text-[13px] font-medium tracking-[0.2em] uppercase whitespace-nowrap shrink-0"
          >
            <span className={idx % 2 === 0 ? 'text-slate-200' : 'text-[#D9B643]'}>{item}</span>
            <span aria-hidden="true" className="w-1.5 h-1.5 rotate-45 bg-[#C9A227]/65 shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
};
