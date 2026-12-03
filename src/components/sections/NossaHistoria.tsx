import { useCallback, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { Link } from 'react-router';
import historiaPicture from '../../assets/images/historia-resort.webp?format=webp&w=480;768;1280;1920&as=picture';
import paperGrain from '../../assets/graphics/paper-grain.webp';
import { HOME_CONTENT } from '../../data/home';
import { ResponsiveImage } from '../ui/ResponsiveImage';
import styles from './NossaHistoria.module.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MotionLink = motion.create(Link);
const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

/** Folhas tropicais em primeiro plano desfocado no canto inferior esquerdo (profundidade fiel à referência) */
function ForegroundTropicalLeafSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 240"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="nhLeafDark" x1="0%" y1="100%" x2="88%" y2="8%">
          <stop offset="0%" stopColor="#1D2B19" />
          <stop offset="55%" stopColor="#394B2B" />
          <stop offset="100%" stopColor="#5C6E42" />
        </linearGradient>
        <linearGradient id="nhLeafLight" x1="0%" y1="100%" x2="92%" y2="18%">
          <stop offset="0%" stopColor="#2A3B22" />
          <stop offset="60%" stopColor="#4F6237" />
          <stop offset="100%" stopColor="#778757" />
        </linearGradient>
      </defs>
      {/* Folha superior esquerda */}
      <path
        d="M-30 165 C4 128, 34 86, 62 34 C38 68, 12 96, -34 118 Z"
        fill="url(#nhLeafDark)"
        opacity="0.88"
      />
      {/* Folha central alongada */}
      <path
        d="M-24 238 C28 192, 92 162, 178 158 C126 184, 72 214, 18 252 Z"
        fill="url(#nhLeafLight)"
        opacity="0.92"
      />
      {/* Folha principal em arco sobre o canto */}
      <path
        d="M-18 248 C58 176, 152 156, 256 206 C272 214, 286 226, 298 242 C242 222, 178 214, 118 232 C74 244, 34 256, -18 248 Z"
        fill="url(#nhLeafDark)"
      />
      {/* Folha secundária ascendente à direita */}
      <path
        d="M108 246 C158 196, 214 176, 276 196 C236 208, 198 228, 164 254 Z"
        fill="url(#nhLeafLight)"
        opacity="0.82"
      />
    </svg>
  );
}

export function NossaHistoria() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { nossaHistoria } = HOME_CONTENT;

  // Reflexo dourado sutil acompanhando o ponteiro sobre a fotografia da varanda
  const pointerX = useMotionValue(58);
  const pointerY = useMotionValue(46);
  const smoothX = useSpring(pointerX, { stiffness: 135, damping: 26, mass: 0.65 });
  const smoothY = useSpring(pointerY, { stiffness: 135, damping: 26, mass: 0.65 });
  const twilightSheen = useMotionTemplate`radial-gradient(560px circle at ${smoothX}% ${smoothY}%, rgba(255, 236, 196, 0.3) 0%, rgba(232, 199, 136, 0.09) 42%, rgba(255, 236, 196, 0) 74%)`;

  const handleMediaPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || !mediaRef.current) return;
      const rect = mediaRef.current.getBoundingClientRect();
      pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
      pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
    },
    [pointerX, pointerY, prefersReducedMotion],
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Entrada sequencial do eyebrow + 3 linhas mascaradas do título + corpo + CTA
        gsap.from('[data-nh-eyebrow]', {
          y: 16,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });

        gsap.from('[data-nh-line]', {
          yPercent: 118,
          rotateZ: 1.0,
          duration: 1.15,
          stagger: 0.12,
          ease: 'power4.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 74%',
            once: true,
          },
        });

        gsap.from('[data-nh-copy]', {
          y: 22,
          opacity: 0,
          duration: 0.95,
          stagger: 0.14,
          delay: 0.25,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 74%',
            once: true,
          },
        });

        // 2. Abertura cinematográfica e parallax independente na fotografia em curva S
        gsap.fromTo(
          '[data-nh-photo-zoom]',
          { scale: 1.09 },
          {
            scale: 1,
            duration: 1.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          },
        );

        gsap.fromTo(
          '[data-nh-photo-parallax]',
          { yPercent: -4.5 },
          {
            yPercent: 4.5,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );

        // 3. Parallax contraposto nas camadas translúcidas de papel/velino (curvas orgânicas)
        gsap.fromTo(
          '[data-nh-arc-top]',
          { yPercent: -8, opacity: 0.45 },
          {
            yPercent: 10,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );

        gsap.fromTo(
          '[data-nh-arc-bottom]',
          { yPercent: 10 },
          {
            yPercent: -8,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );

        // 4. Profundidade na folhagem em primeiro plano no canto inferior esquerdo
        gsap.fromTo(
          '[data-nh-leaf-parallax]',
          { yPercent: 10 },
          {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="nossa-historia"
      aria-labelledby="heading-nossa-historia"
      className={styles.section}
    >
      {/* Camada contínua de papel artesanal com borda rasgada no topo (Hero -> Nossa História) */}
      <div aria-hidden="true" className={styles.paperShadowWrap}>
        <div className={styles.deckledFiberUnderlay} />
        <div className={styles.backgroundLayer}>
          <div className={styles.paperNoise} />
          <div
            className={styles.paperOverlay}
            style={{ backgroundImage: `url(${paperGrain})` }}
          />
          <div className={styles.warmVignette} />
        </div>
      </div>

      {/* Palco principal full-bleed com a curva S orgânica à direita */}
      <div className={styles.stageSurface}>
        {/* Arcos translúcidos em velino areia-dourada acompanhando a curva S (topo e base) */}
        <div aria-hidden="true" className={styles.vellumArcsLayer}>
          <div data-nh-arc-top className={styles.vellumArcTop} />
          <div data-nh-arc-bottom className={styles.vellumArcBottom} />
        </div>

        {/* Fotografia ampla sangrando à direita com recorte orgânico em curva S */}
        <div
          ref={mediaRef}
          onPointerMove={handleMediaPointerMove}
          className={styles.mediaStage}
        >
          <div className={styles.mediaCurveMask}>
            <div data-nh-photo-parallax className={styles.photoParallax}>
              <div data-nh-photo-zoom className={styles.photoZoomWrap}>
                <ResponsiveImage
                  picture={historiaPicture}
                  alt={nossaHistoria.imageAlt}
                  sizes="(max-width: 1024px) 100vw, 64vw"
                  className="block w-full h-full"
                  imgClassName={styles.photoImg}
                />
              </div>
            </div>

            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                className={styles.twilightSheen}
                style={{ backgroundImage: twilightSheen }}
              />
            )}
          </div>
        </div>

        {/* Folhagem tropical desfocada em primeiro plano (canto inferior esquerdo) */}
        <div
          aria-hidden="true"
          data-nh-leaf-parallax
          className={styles.foregroundLeafWrap}
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { rotate: [-1.4, 1.4, -1.4], x: [0, 3, 0] }
            }
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={styles.foregroundLeafMotion}
          >
            <ForegroundTropicalLeafSvg className={styles.foregroundLeafSvg} />
          </motion.div>
        </div>

        {/* Coluna Editorial Esquerda — sobrepondo suavemente o contorno orgânico como na referência */}
        <div className={styles.contentContainer}>
          <div className={styles.copyColumn}>
            <p data-nh-eyebrow className={styles.eyebrow}>
              {nossaHistoria.sectionIndex} — {nossaHistoria.eyebrow}
            </p>

            <h2 id="heading-nossa-historia" className={styles.headline}>
              <span className={styles.lineMask}>
                <span data-nh-line className={styles.lineInner}>
                  Um refúgio
                </span>
              </span>
              <span className={styles.lineMask}>
                <span data-nh-line className={styles.lineInner}>
                  nascido no ritmo
                </span>
              </span>
              <span className={styles.lineMask}>
                <span data-nh-line className={styles.lineInner}>
                  da <em className={styles.headlineItalic}>natureza.</em>
                </span>
              </span>
            </h2>

            <p data-nh-copy className={styles.body}>
              {nossaHistoria.body}
            </p>

            {/* CTA sem linha — tipografia Montserrat espaçada + portal cinético da seta */}
            <div data-nh-copy className={styles.ctaWrapper}>
              <MotionLink
                to={nossaHistoria.ctaTo}
                initial="rest"
                whileHover="hover"
                whileTap={{ scale: 0.985 }}
                className={styles.ctaLink}
              >
                <span>{nossaHistoria.ctaLabel}</span>
                <span aria-hidden="true" className={styles.ctaArrowPortal}>
                  <motion.span
                    variants={{
                      rest: { x: 0, opacity: 1 },
                      hover: { x: 16, opacity: 0 },
                    }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="inline-flex"
                  >
                    <ArrowRight className={styles.ctaArrow} strokeWidth={1.45} />
                  </motion.span>
                  <motion.span
                    variants={{
                      rest: { x: -16, opacity: 0 },
                      hover: { x: 0, opacity: 1 },
                    }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="absolute inline-flex"
                  >
                    <ArrowRight className={styles.ctaArrow} strokeWidth={1.45} />
                  </motion.span>
                </span>
              </MotionLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
