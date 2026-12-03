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
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import localizacaoPicture from '../../assets/images/localizacao-praia-sao-jose.webp?format=webp&w=480;768;1280;1920&as=picture';
import paperGrain from '../../assets/graphics/paper-grain.webp';
import { LOCATION_CONTENT } from '../../data/home';
import { ResponsiveImage } from '../ui/ResponsiveImage';
import styles from './Localizacao.module.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function Localizacao() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Respiração orgânica vinculada ao scroll com mola suave (Motion + Lenis)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    mass: 0.75,
  });
  const frameScale = useTransform(smoothScroll, [0, 0.42, 1], [0.94, 1, 1.015]);
  const frameY = useTransform(smoothScroll, [0, 1], [28, -22]);
  const innerImgY = useTransform(smoothScroll, [0, 1], ['-5%', '5%']);

  // Reflexo solar costeiro acompanhando suavemente o ponteiro
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(42);
  const smoothX = useSpring(pointerX, { stiffness: 140, damping: 26, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 140, damping: 26, mass: 0.6 });
  const coastalSheen = useMotionTemplate`radial-gradient(540px circle at ${smoothX}% ${smoothY}%, rgba(255, 245, 220, 0.32) 0%, rgba(232, 199, 136, 0.1) 42%, rgba(255, 245, 220, 0) 72%)`;

  const handlePhotoMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || !photoRef.current) return;
      const rect = photoRef.current.getBoundingClientRect();
      pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
      pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
    },
    [pointerX, pointerY, prefersReducedMotion],
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-loc-eyebrow]', {
          y: 16,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });

        gsap.from('[data-loc-line]', {
          yPercent: 118,
          rotateZ: 1.1,
          duration: 1.15,
          stagger: 0.12,
          ease: 'power4.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });

        gsap.from('[data-loc-copy]', {
          y: 20,
          opacity: 0,
          duration: 0.92,
          stagger: 0.14,
          delay: 0.22,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });

        gsap.fromTo(
          '[data-loc-photo-reveal]',
          { clipPath: 'inset(7% 0% 0% 0% round 16px)', opacity: 0.82 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
            opacity: 1,
            duration: 1.25,
            ease: 'power3.out',
            clearProps: 'clipPath,opacity',
            scrollTrigger: {
              trigger: '[data-loc-photo-reveal]',
              start: 'top 84%',
              once: true,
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
      id="localizacao"
      aria-labelledby="heading-localizacao"
      className={styles.section}
    >
      {/* Fundo contínuo em papel artesanal idêntico às seções adjacentes */}
      <div aria-hidden="true" className={styles.paperBackdrop}>
        <div className={styles.paperNoise} />
        <div
          className={styles.paperGrain}
          style={{ backgroundImage: `url(${paperGrain})` }}
        />
      </div>

      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Alternância visual orgânica (foto à esquerda no desktop, criando fluxo em Z a partir de Nossa História) */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { scale: frameScale, y: frameY }
            }
            className={styles.mediaColumn}
          >
            <div
              ref={photoRef}
              onPointerMove={handlePhotoMove}
              data-loc-photo-reveal
              className={styles.photoFrame}
            >
              <motion.div
                style={prefersReducedMotion ? undefined : { y: innerImgY }}
                className={styles.photoParallax}
              >
                <ResponsiveImage
                  picture={localizacaoPicture}
                  alt={LOCATION_CONTENT.imageAlt}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="block w-full h-full"
                  imgClassName={styles.photoImg}
                />
              </motion.div>

              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  className={styles.coastalSheen}
                  style={{ backgroundImage: coastalSheen }}
                />
              )}
            </div>
          </motion.div>

          {/* Coluna Editorial Direita: narrativa limpa sem linhas */}
          <div className={styles.copyColumn}>
            <p data-loc-eyebrow className={styles.eyebrow}>
              {LOCATION_CONTENT.sectionIndex} — {LOCATION_CONTENT.eyebrow}
            </p>

            <h2 id="heading-localizacao" className={styles.headline}>
              {LOCATION_CONTENT.titleLines.map((line) => (
                <span key={line} className={styles.lineMask}>
                  <span data-loc-line className={styles.lineInner}>
                    {line}
                  </span>
                </span>
              ))}
            </h2>

            <p data-loc-copy className={styles.body}>
              {LOCATION_CONTENT.body}
            </p>

            <div data-loc-copy>
              <motion.a
                href={LOCATION_CONTENT.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="location-directions"
                initial="rest"
                whileHover="hover"
                whileTap={{ scale: 0.985 }}
                className={styles.leftCta}
              >
                <span>{LOCATION_CONTENT.ctaLabel}</span>
                <span aria-hidden="true" className={styles.ctaArrowPortal}>
                  <motion.span
                    variants={{
                      rest: { x: 0, opacity: 1 },
                      hover: { x: 16, opacity: 0 },
                    }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="inline-flex"
                  >
                    <ArrowRight className={styles.leftCtaArrow} strokeWidth={1.45} />
                  </motion.span>
                  <motion.span
                    variants={{
                      rest: { x: -16, opacity: 0 },
                      hover: { x: 0, opacity: 1 },
                    }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="absolute inline-flex"
                  >
                    <ArrowRight className={styles.leftCtaArrow} strokeWidth={1.45} />
                  </motion.span>
                </span>
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
