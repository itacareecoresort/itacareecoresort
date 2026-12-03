import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { OMNIBEES_URL } from '../../data/home';

interface ReserveButtonProps {
  ctaId:
    | 'header-reserve'
    | 'mobile-header-reserve'
    | 'mobile-drawer-reserve'
    | 'footer-reserve'
    | 'internal-reserve';
  variant?:
    | 'navbar-solid'
    | 'navbar-hero'
    | 'navbar-glass'
    | 'solid'
    | 'outline'
    | 'footer-premium';
  compact?: boolean;
  magnetic?: boolean;
  className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ReserveButton({
  ctaId,
  variant = 'solid',
  compact = false,
  magnetic = false,
  className = '',
}: ReserveButtonProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  // Atração magnética sutil via Motion springs
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const magX = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.45 });
  const magY = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.45 });

  const handlePointerMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (!magnetic || prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = linkRef.current?.getBoundingClientRect();
    if (!rect) return;
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rawX.set(offsetX * 6);
    rawY.set(offsetY * 3.5);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  const isFooterPremium = variant === 'footer-premium';

  const variantClasses: Record<NonNullable<ReserveButtonProps['variant']>, string> = {
    'navbar-solid':
      'bg-forest-deep text-cream border border-cream/20 hover:bg-forest shadow-sm',
    'navbar-hero':
      'bg-[#191612]/52 backdrop-blur-xs text-cream border border-cream/55 hover:bg-cream hover:text-forest-deep shadow-sm px-6',
    'navbar-glass':
      'bg-[#935730] text-cream border border-[#b8794e]/45 hover:bg-[#7d4724] shadow-[0_8px_22px_-8px_rgba(24,14,6,0.58)] px-6',
    solid:
      'bg-cocoa text-cream border border-transparent hover:bg-cocoa-hover shadow-sm',
    outline:
      'bg-transparent text-cream border border-cream/35 hover:bg-cream hover:text-forest-deep',
    'footer-premium':
      'bg-[#8A5A36] text-cream border border-transparent shadow-[0_14px_34px_-12px_rgba(153,124,67,0.52)] hover:shadow-[0_18px_42px_-10px_rgba(218,182,110,0.55)] px-7 py-3',
  };

  const sizeClasses = compact
    ? 'px-4 py-2 text-[12.5px] gap-1.5'
    : isFooterPremium
      ? 'text-[13.5px] gap-2.5'
      : 'px-6 py-2.5 text-[13px] gap-2';

  return (
    <motion.a
      ref={linkRef}
      href={OMNIBEES_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-cta={ctaId}
      style={magnetic && !prefersReducedMotion ? { x: magX, y: magY } : undefined}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={handlePointerLeave}
      whileHover={prefersReducedMotion ? undefined : { scale: isFooterPremium ? 1.04 : 1.025 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 360, damping: 24 }}
      className={`group relative overflow-hidden inline-flex items-center justify-center rounded-full font-sans font-medium tracking-[0.04em] transition-[background-color,color,border-color,box-shadow] duration-300 ${variantClasses[variant]} ${sizeClasses} ${className}`}
    >
      {/* Preenchimento líquido dourado-cobre exclusivo do botão Reservar no footer */}
      {isFooterPremium && !prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          initial={{ y: '100%' }}
          animate={{ y: hovered ? '0%' : '100%' }}
          transition={{ duration: 0.44, ease: EASE }}
          className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-[#997C43] via-[#B49052] to-[#997C43]"
        />
      )}

      {/* Brilho diagonal dourado atravessando a pílula no hover */}
      {!prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          initial={{ x: '-130%', opacity: 0 }}
          animate={
            hovered
              ? { x: '170%', opacity: [0, 0.62, 0] }
              : { x: '-130%', opacity: 0 }
          }
          transition={{ duration: 0.78, ease: EASE }}
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-24 bg-gradient-to-r from-transparent via-cream/40 to-transparent"
        />
      )}

      <span className="relative z-10">Reservar</span>

      {/* Portal cinético da seta */}
      <span
        aria-hidden="true"
        className="relative z-10 inline-flex w-4 h-4 overflow-hidden items-center justify-center"
      >
        <motion.span
          animate={
            hovered && !prefersReducedMotion
              ? { x: 16, opacity: 0 }
              : { x: 0, opacity: 1 }
          }
          transition={{ duration: 0.26, ease: EASE }}
          className="absolute inset-0 inline-flex items-center justify-center"
        >
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
        </motion.span>
        <motion.span
          initial={{ x: -16, opacity: 0 }}
          animate={
            hovered && !prefersReducedMotion
              ? { x: 0, opacity: 1 }
              : { x: -16, opacity: 0 }
          }
          transition={{ duration: 0.3, delay: hovered ? 0.05 : 0, ease: EASE }}
          className="absolute inset-0 inline-flex items-center justify-center"
        >
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
        </motion.span>
      </span>
    </motion.a>
  );
}
