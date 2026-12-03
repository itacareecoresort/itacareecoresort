import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import coastEtching from '../../assets/graphics/itacare-costa-etching.webp';
import styles from './ItacareCoastGraphic.module.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ItacareCoastGraphicProps {
  triggerRef: React.RefObject<HTMLElement | null>;
}

const INK_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Composição cartográfica da costa de Itacaré fiel à direção de arte:
 * - Quadrante superior esquerdo: rosa dos ventos náutica + curvas topográficas sutis em SVG.
 * - Quadrante inferior esquerdo: gravura transparente da costa de Itacaré + traços SVG animados
 *   (Rio de Contas, enseadas, batimetria respirando com a maré e marcador pulsante na Praia de São José).
 */
export function ItacareCoastGraphic({ triggerRef }: ItacareCoastGraphicProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-coast-etching]',
          {
            clipPath: 'inset(0% 100% 0% 0%)',
            scale: 1.05,
            opacity: 0.2,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            opacity: 1,
            duration: 1.9,
            ease: 'power3.out',
            clearProps: 'clipPath,transform',
          },
        );

        if (triggerRef.current) {
          gsap.to('[data-coast-parallax]', {
            yPercent: 9,
            ease: 'none',
            scrollTrigger: {
              trigger: triggerRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: wrapRef, dependencies: [triggerRef] },
  );

  // Micro-parallax suave seguindo o cursor no desktop (GSAP quickTo)
  useEffect(() => {
    const el = pointerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isCoarsePointer) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 1.25, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 1.25, ease: 'power3.out' });

    const handleMove = (event: MouseEvent) => {
      const normX = event.clientX / window.innerWidth - 0.5;
      const normY = event.clientY / window.innerHeight - 0.5;
      xTo(normX * -12);
      yTo(normY * -9);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div ref={wrapRef} aria-hidden="true" className={styles.container}>
      <div data-coast-parallax className={styles.parallaxTrack}>
        <div ref={pointerRef} className={styles.pointerDrift}>
          {/* Topo esquerdo: rosa dos ventos náutica + curvas topográficas delicadas */}
          <svg
            viewBox="0 0 560 460"
            preserveAspectRatio="xMinYMin slice"
            fill="none"
            className={styles.topVectorOverlay}
          >
            {/* Curvas topográficas sutis de relevo costeiro */}
            <motion.g
              stroke="#7A6549"
              strokeWidth="0.65"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.24 }}
              transition={{ duration: 1.8, delay: 0.2, ease: INK_EASE }}
            >
              <path d="M-20 34 C64 46, 138 92, 186 154 C228 208, 286 220, 360 198" />
              <path d="M-20 62 C52 78, 124 120, 168 178 C206 228, 260 242, 336 224" />
              <path d="M-20 94 C44 114, 108 154, 148 208 C182 254, 224 274, 294 264" />
              <path d="M126 -14 C156 44, 202 88, 268 106 C318 120, 366 116, 412 94" />
              <path d="M168 -14 C194 34, 232 68, 286 84 C328 96, 370 92, 412 72" />
              <path d="M10 284 C54 316, 84 366, 98 424" />
              <path d="M-12 312 C34 344, 62 388, 74 446" />
            </motion.g>

            {/* Rosa dos ventos 8 pontas posicionada exatamente abaixo da margem esquerda do logo */}
            <motion.g
              transform="translate(56 176)"
              initial={{ opacity: 0, rotate: -22, scale: 0.88 }}
              animate={{ opacity: 0.58, rotate: 0, scale: 1 }}
              transition={{ duration: 1.7, delay: 0.2, ease: INK_EASE }}
              stroke="#6B563B"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="0" cy="0" r="11" strokeWidth="0.7" strokeDasharray="1.5 2.4" />
              <circle cx="0" cy="0" r="3.2" strokeWidth="0.85" />
              <path d="M0 -28 L3.4 -5 L0 0 L-3.4 -5 Z" fill="#6B563B" fillOpacity="0.34" strokeWidth="0.75" />
              <path d="M0 28 L3.4 5 L0 0 L-3.4 5 Z" strokeWidth="0.75" />
              <path d="M28 0 L5 3.4 L0 0 L5 -3.4 Z" strokeWidth="0.75" />
              <path d="M-28 0 L-5 3.4 L0 0 L-5 -3.4 Z" strokeWidth="0.75" />
              <path d="M-14 -14 L-2.4 -4 L0 0 L-4 -2.4 Z" strokeWidth="0.55" />
              <path d="M14 -14 L4 -2.4 L0 0 L2.4 -4 Z" strokeWidth="0.55" />
              <path d="M14 14 L2.4 4 L0 0 L4 2.4 Z" strokeWidth="0.55" />
              <path d="M-14 14 L-4 2.4 L0 0 L-2.4 4 Z" strokeWidth="0.55" />
              {/* Linhas náuticas finíssimas */}
              <line x1="0" y1="-34" x2="0" y2="-135" strokeWidth="0.45" opacity="0.45" />
              <line x1="0" y1="34" x2="0" y2="170" strokeWidth="0.45" opacity="0.4" />
              <line x1="34" y1="0" x2="180" y2="0" strokeWidth="0.45" opacity="0.3" />
            </motion.g>
          </svg>

          {/* Canto inferior esquerdo: gravura da costa de Itacaré + traços SVG animados */}
          <div className={styles.lowerMapAnchor}>
            <div data-coast-etching className={styles.etchingReveal}>
              <img
                src={coastEtching}
                alt=""
                width={900}
                height={700}
                loading="eager"
                decoding="async"
                className={styles.etchingImg}
              />
            </div>

            <svg
              viewBox="0 0 520 400"
              preserveAspectRatio="xMinYMax slice"
              fill="none"
              className={styles.lowerVectorOverlay}
            >
              {/* Curso do Rio de Contas desenhando-se suavemente */}
              <motion.path
                d="M-10 86 C48 92, 98 118, 148 148 C192 174, 232 172, 276 206 C318 238, 356 274, 412 296"
                stroke="#7A5A32"
                strokeWidth="1.25"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.56 }}
                transition={{ duration: 2.2, delay: 0.35, ease: INK_EASE }}
              />

              {/* Contorno da linha costeira de Itacaré */}
              <motion.path
                d="M116 32 C158 76, 206 112, 254 146 C294 174, 286 208, 318 238 C354 272, 386 306, 434 342"
                stroke="#5A4B35"
                strokeWidth="1.1"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.5 }}
                transition={{ duration: 2.4, delay: 0.22, ease: INK_EASE }}
              />

              {/* Curvas batimétricas costeiras respirando suavemente */}
              <motion.g
                animate={{ x: [0, 4, 0], opacity: [0.28, 0.54, 0.28] }}
                transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
                stroke="#8F6A48"
                strokeLinecap="round"
              >
                <motion.path
                  d="M276 154 C316 184, 336 220, 378 256 C414 286, 444 316, 474 348"
                  strokeWidth="0.8"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.5, delay: 0.6, ease: INK_EASE }}
                />
                <motion.path
                  d="M304 166 C344 196, 366 232, 408 268 C442 296, 470 326, 496 356"
                  strokeWidth="0.65"
                  strokeDasharray="3.5 3.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.7, delay: 0.8, ease: INK_EASE }}
                />
              </motion.g>

              {/* Marcador dourado pulsante na enseada preservada */}
              <g transform="translate(318 238)">
                <motion.circle
                  cx="0"
                  cy="0"
                  r="5.5"
                  stroke="#997C43"
                  strokeWidth="1.1"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: [0.85, 2.6], opacity: [0.68, 0] }}
                  transition={{ duration: 3.4, delay: 1.1, repeat: Infinity, ease: 'easeOut' }}
                />
                <motion.circle
                  cx="0"
                  cy="0"
                  r="2.8"
                  fill="#997C43"
                  stroke="#EFE6D6"
                  strokeWidth="0.9"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.65, delay: 1.05, ease: INK_EASE }}
                />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
