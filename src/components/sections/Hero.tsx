import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import heroPicture from '../../assets/images/hero-deck-rede.webp?format=webp&w=480;768;1280;1920&as=picture';
import heroPalmCanopy from '../../assets/graphics/hero-palm-canopy.svg';
import heroForegroundFoliage from '../../assets/graphics/hero-foreground-foliage.svg';
import paperGrain from '../../assets/graphics/paper-grain.webp';
import { HOME_CONTENT } from '../../data/home';
import { ItacareCoastGraphic } from '../ui/ItacareCoastGraphic';
import { ResponsiveImage } from '../ui/ResponsiveImage';
import styles from './Hero.module.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MotionLink = motion.create(Link);
const CINEMATIC_EASE = [0.22, 1, 0.36, 1] as const;

const HEADLINE_LINES = ['Onde a natureza', 'encontra o seu', 'tempo.'];
const HERO_VIDEO_SRC = '/videos/hero-itacare.mp4';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const { hero } = HOME_CONTENT;

  // Gerencia reprodução inteligente do vídeo (respeita prefers-reduced-motion e pausa fora da viewport)
  useEffect(() => {
    const video = videoRef.current;
    const section = heroRef.current;
    if (!video || !section) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncPlayback = (isVisible: boolean) => {
      if (reducedMotionQuery.matches || !isVisible) {
        video.pause();
        return;
      }
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Navegador bloqueou autoplay; o poster de alta resolução permanece visível
        });
      }
    };

    let currentlyVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        currentlyVisible = entries[0]?.isIntersecting ?? false;
        syncPlayback(currentlyVisible);
      },
      { threshold: 0.05 },
    );

    observer.observe(section);
    const handleMotionChange = () => syncPlayback(currentlyVisible);
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    if (video.readyState >= 2) {
      setVideoReady(true);
    }

    return () => {
      observer.disconnect();
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Entrada cinematográfica sequencial no carregamento
        const introTl = gsap.timeline({ defaults: { ease: 'power4.out' } });

        introTl
          .fromTo(
            '[data-hero-kenburns]',
            { scale: 1.1 },
            { scale: 1, duration: 2.3, ease: 'power2.out' },
            0,
          )
          .from(
            '[data-hero-palm]',
            { y: -24, opacity: 0, duration: 1.5, ease: 'power3.out' },
            0.05,
          )
          .from(
            '[data-hero-line]',
            {
              yPercent: 118,
              rotateZ: 1.1,
              duration: 1.15,
              stagger: 0.13,
              clearProps: 'transform',
            },
            0.22,
          )
          .from(
            '[data-hero-subtitle]',
            {
              y: 18,
              opacity: 0,
              filter: 'blur(5px)',
              duration: 1.0,
              ease: 'power3.out',
              clearProps: 'transform,opacity,filter',
            },
            0.58,
          )
          .from(
            '[data-hero-cta]',
            {
              y: 14,
              opacity: 0,
              duration: 0.9,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.74,
          )
          .from(
            '[data-hero-foliage]',
            { y: 36, opacity: 0, duration: 1.35, ease: 'power3.out' },
            0.3,
          );

        // 2. Parallax em 3 planos de profundidade vinculados ao scroll (Lenis + ScrollTrigger)
        gsap.to('[data-hero-parallax]', {
          yPercent: 14,
          scale: 1.05,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('[data-hero-palm]', {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('[data-hero-foliage]', {
          yPercent: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('[data-hero-copy-stage]', {
          y: -40,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: heroRef },
  );

  return (
    <section
      ref={heroRef}
      aria-label="Apresentação do Itacaré Eco Resort"
      className={styles.hero}
    >
      {/* Plano 1 (Fundo): Vídeo oficial do Itacaré Eco Resort com fallback instantâneo em alta resolução */}
      <div className={styles.mediaLayer}>
        <div data-hero-parallax className={styles.mediaParallax}>
          <div data-hero-kenburns className={styles.mediaKenBurns}>
            <ResponsiveImage
              picture={heroPicture}
              alt={hero.imageAlt}
              sizes="100vw"
              priority
              className="block w-full h-full"
              imgClassName={styles.mediaImg}
            />
            <video
              ref={videoRef}
              src={HERO_VIDEO_SRC}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              tabIndex={-1}
              onLoadedData={() => setVideoReady(true)}
              onCanPlay={() => setVideoReady(true)}
              className={`${styles.mediaVideo} ${
                videoReady ? styles.mediaVideoReady : ''
              }`}
            />
          </div>
        </div>

        <div aria-hidden="true" className={styles.topNavScrim} />

        {/* Respiração dourada suave no horizonte */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.45, 0.8, 0.45], scale: [1, 1.05, 1] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
          className={styles.ambientGlow}
        />
      </div>

      {/* Plano 2: Pergaminho artesanal à esquerda com degradê suave da esquerda para a direita */}
      <div aria-hidden="true" className={styles.parchmentLayer}>
        <div className={styles.parchmentNoise} />
        <div
          className={styles.parchmentGrain}
          style={{ backgroundImage: `url(${paperGrain})` }}
        />
      </div>

      {/* Véu horizontal sedoso suavizando o degradê da esquerda para a direita */}
      <div aria-hidden="true" className={styles.smoothHorizontalVeil} />

      {/* Cartografia animada da costa de Itacaré + rosa dos ventos (esquerda) */}
      <ItacareCoastGraphic triggerRef={heroRef} />

      {/* Folhas de coqueiro no topo centro-esquerdo balançando suavemente com a brisa */}
      <div aria-hidden="true" data-hero-palm className={styles.palmCanopyWrap}>
        <motion.img
          src={heroPalmCanopy}
          alt=""
          width={560}
          height={360}
          loading="eager"
          decoding="async"
          animate={{ rotate: [-1.1, 1.3, -1.1] }}
          transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
          className={styles.palmCanopySvg}
        />
      </div>

      {/* Plano 3: Palco editorial 100svh */}
      <div className={styles.viewportStage}>
        <div data-hero-copy-stage className={styles.contentWrap}>
          <h1 className={styles.headline}>
            {HEADLINE_LINES.map((line) => (
              <span key={line} className={styles.lineMask}>
                <span data-hero-line className={styles.lineInner}>
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p data-hero-subtitle className={styles.subtitle}>
            {hero.subtitle}
          </p>

          <div data-hero-cta className={styles.ctaRow}>
            <MotionLink
              to={hero.ctaTo}
              initial="rest"
              whileHover="hover"
              whileTap={{ scale: 0.985 }}
              className={styles.ctaLink}
            >
              <span>{hero.ctaLabel}</span>
              <span aria-hidden="true" className={styles.ctaArrowPortal}>
                <motion.span
                  variants={{
                    rest: { x: 0, opacity: 1 },
                    hover: { x: 16, opacity: 0 },
                  }}
                  transition={{ duration: 0.3, ease: CINEMATIC_EASE }}
                  className="inline-flex"
                >
                  <ArrowRight className={styles.ctaArrow} strokeWidth={1.45} />
                </motion.span>
                <motion.span
                  variants={{
                    rest: { x: -16, opacity: 0 },
                    hover: { x: 0, opacity: 1 },
                  }}
                  transition={{ duration: 0.3, ease: CINEMATIC_EASE }}
                  className="absolute inline-flex"
                >
                  <ArrowRight className={styles.ctaArrow} strokeWidth={1.45} />
                </motion.span>
              </span>
            </MotionLink>
          </div>
        </div>
      </div>

      {/* Plano 4 (Primeiro plano desfocado): Folhagem tropical na base centro-esquerda */}
      <div
        aria-hidden="true"
        data-hero-foliage
        className={styles.foregroundFoliageWrap}
      >
        <motion.img
          src={heroForegroundFoliage}
          alt=""
          width={520}
          height={320}
          loading="eager"
          decoding="async"
          animate={{ rotate: [0.8, -0.9, 0.8] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
          className={styles.foregroundFoliageSvg}
        />
      </div>
    </section>
  );
}
