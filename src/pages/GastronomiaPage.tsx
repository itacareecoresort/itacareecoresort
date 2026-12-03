import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Expand,
  GalleryHorizontalEnd,
  LayoutGrid,
  Leaf,
  UtensilsCrossed,
  Waves,
  X,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { Link } from 'react-router';
import paperGrain from '../assets/graphics/paper-grain.webp';
import {
  GASTRONOMY_PAGE_DATA,
  GASTRONOMY_PHOTOS,
  type GastronomyCategory,
  type GastronomyPhoto,
} from '../data/gastronomia';
import { OMNIBEES_URL, SITE_URL } from '../data/home';
import { AmbientCanopyLayer } from '../components/ui/AmbientCanopyLayer';
import { ReserveButton } from '../components/ui/ReserveButton';
import { SeoSchema } from '../components/ui/SeoSchema';
import { TornEdgeDivider } from '../components/ui/TornEdgeDivider';
import styles from './GastronomiaPage.module.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
const SPRING_SNAPPY = { type: 'spring' as const, stiffness: 340, damping: 28 };

type GalleryFilter = 'all' | GastronomyCategory;
type GalleryMode = 'mosaic' | 'filmstrip';

const FILTER_OPTIONS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'Todos os momentos' },
  { id: 'pratos', label: 'Pratos e Moqueca' },
  { id: 'ambiente', label: 'Restaurante' },
  { id: 'manha-drinks', label: 'Café da manhã e Drinks' },
];

/** Folhagem tropical suave no canto inferior esquerdo (ecos da referência editorial) */
function CornerBotanicalLeaf({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 340 220"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="gastroLeafA" x1="0%" y1="100%" x2="88%" y2="10%">
          <stop offset="0%" stopColor="#1B2B1B" />
          <stop offset="56%" stopColor="#384D2E" />
          <stop offset="100%" stopColor="#607549" />
        </linearGradient>
        <linearGradient id="gastroLeafB" x1="0%" y1="100%" x2="92%" y2="20%">
          <stop offset="0%" stopColor="#263923" />
          <stop offset="58%" stopColor="#4D633A" />
          <stop offset="100%" stopColor="#7A8E5B" />
        </linearGradient>
      </defs>
      <path
        d="M12 224 C10 156, 22 96, 12 22 C42 74, 58 134, 62 224 Z"
        fill="url(#gastroLeafA)"
        opacity="0.92"
      />
      <path
        d="M44 226 C64 162, 110 112, 174 86 C138 132, 106 176, 84 228 Z"
        fill="url(#gastroLeafB)"
        opacity="0.94"
      />
      <path
        d="M84 228 C128 176, 186 154, 260 156 C214 180, 174 202, 140 232 Z"
        fill="url(#gastroLeafA)"
        opacity="0.88"
      />
    </svg>
  );
}

interface PureCulinaryTileProps {
  photo: GastronomyPhoto;
  spanClass: string;
  prefersReducedMotion: boolean | null;
  onClick: () => void;
}

function PureCulinaryTile({
  photo,
  spanClass,
  prefersReducedMotion,
  onClick,
}: PureCulinaryTileProps) {
  const tileRef = useRef<HTMLButtonElement>(null);
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 28, mass: 0.45 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 28, mass: 0.45 });
  const glowBg = useMotionTemplate`radial-gradient(360px circle at ${smoothX}% ${smoothY}%, rgba(255, 241, 208, 0.24) 0%, rgba(237, 213, 163, 0.06) 45%, rgba(255, 241, 208, 0) 75%)`;

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      if (prefersReducedMotion || !tileRef.current) return;
      const rect = tileRef.current.getBoundingClientRect();
      pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
      pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
    },
    [pointerX, pointerY, prefersReducedMotion],
  );

  return (
    <motion.button
      ref={tileRef}
      type="button"
      layout={!prefersReducedMotion}
      initial={
        prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }
      }
      animate={{ opacity: 1, scale: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
      transition={{
        layout: { type: 'spring', stiffness: 250, damping: 28 },
        opacity: { duration: 0.34, ease: EDITORIAL_EASE },
        scale: { duration: 0.42, ease: EDITORIAL_EASE },
      }}
      onPointerMove={handlePointerMove}
      onClick={onClick}
      aria-label={`Ampliar foto: ${photo.alt}`}
      className={`group ${styles.bentoTile} ${spanClass}`}
    >
      <div className={styles.bentoInner}>
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          decoding="async"
          className={styles.bentoImg}
        />

        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className={styles.tileSunlightVeil}
            style={{ backgroundImage: glowBg }}
          />
        )}

        <span aria-hidden="true" className={styles.bentoHoverExpand}>
          <Expand className="w-4 h-4" strokeWidth={1.45} />
        </span>
      </div>
    </motion.button>
  );
}

interface GastronomyLightboxProps {
  photos: GastronomyPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  prefersReducedMotion: boolean | null;
}

function GastronomyLightbox({
  photos,
  activeIndex,
  onClose,
  onNavigate,
  prefersReducedMotion,
}: GastronomyLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, onClose, onNavigate, photos.length]);

  if (typeof document === 'undefined') return null;
  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return createPortal(
    <AnimatePresence>
      {activeIndex !== null && activePhoto && (
        <motion.div
          key="gastro-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Galeria ampliada do Restaurante Mãe Josefa"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
          onClick={onClose}
          className={styles.lightboxBackdrop}
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.96, y: 14 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 10 }
            }
            transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className={styles.lightboxShell}
          >
            <div className={styles.lightboxTop}>
              <div className={styles.lightboxMeta}>
                <span className={styles.lightboxTitle}>
                  Restaurante Mãe Josefa
                </span>
                <span className={styles.lightboxCounter}>
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(photos.length).padStart(2, '0')}
                </span>
              </div>

              <div className={styles.lightboxTopActions}>
                <a
                  href={OMNIBEES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.lightboxReserveBtn}
                >
                  <span>Reservar</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar visualização ampliada"
                  className={styles.lightboxClose}
                >
                  <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className={styles.lightboxStage}>
              <button
                type="button"
                onClick={() =>
                  onNavigate((activeIndex - 1 + photos.length) % photos.length)
                }
                aria-label="Foto anterior"
                className={`${styles.lightboxNav} ${styles.lightboxPrev}`}
              >
                <ArrowLeft className="w-5 h-5" strokeWidth={1.4} aria-hidden="true" />
              </button>

              <div className={styles.lightboxViewport}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhoto.id}
                    drag={prefersReducedMotion ? false : 'x'}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -50 || info.velocity.x < -300) {
                        onNavigate((activeIndex + 1) % photos.length);
                      } else if (info.offset.x > 50 || info.velocity.x > 300) {
                        onNavigate(
                          (activeIndex - 1 + photos.length) % photos.length,
                        );
                      }
                    }}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 0.985 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.985 }
                    }
                    transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                    className={styles.lightboxImgFrame}
                  >
                    <img
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      width={activePhoto.width}
                      height={activePhoto.height}
                      className={styles.lightboxImg}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % photos.length)}
                aria-label="Próxima foto"
                className={`${styles.lightboxNav} ${styles.lightboxNext}`}
              >
                <ArrowRight className="w-5 h-5" strokeWidth={1.4} aria-hidden="true" />
              </button>
            </div>

            <div className={styles.lightboxThumbs}>
              {photos.map((photo, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={`gastro-lb-${photo.id}`}
                    type="button"
                    onClick={() => onNavigate(idx)}
                    aria-label={`Ver fotografia ${idx + 1}`}
                    className={`${styles.lightboxThumbBtn} ${
                      isActive ? styles.lightboxThumbActive : ''
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className={styles.lightboxThumbImg}
                    />
                    {isActive && (
                      <motion.span
                        layoutId="gastro-lightbox-ring"
                        transition={SPRING_SNAPPY}
                        aria-hidden="true"
                        className={styles.lightboxThumbRing}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export default function GastronomiaPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const filmstripRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('all');
  const [galleryMode, setGalleryMode] = useState<GalleryMode>('mosaic');
  const [filmstripProgress, setFilmstripProgress] = useState(0);
  const [lightboxState, setLightboxState] = useState<{
    photos: GastronomyPhoto[];
    index: number;
  } | null>(null);

  // Parallax orgânico na Hero
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothHero = useSpring(heroScroll, { stiffness: 90, damping: 26, mass: 0.8 });
  const heroImgY = useTransform(smoothHero, [0, 1], ['0%', '10%']);
  const heroImgScale = useTransform(smoothHero, [0, 1], [1.03, 1.1]);

  // Counter-parallax orgânico no par de fotografias do Restaurante Mãe Josefa
  const { scrollYProgress: storyScroll } = useScroll({
    target: storyRef,
    offset: ['start end', 'end start'],
  });
  const smoothStory = useSpring(storyScroll, { stiffness: 85, damping: 26, mass: 0.85 });
  const dishY = useTransform(smoothStory, [0, 1], [20, -20]);
  const drinkY = useTransform(smoothStory, [0, 1], [-18, 22]);
  const leafY = useTransform(smoothStory, [0, 1], [14, -14]);

  const filteredPhotos = useMemo(() => {
    if (galleryFilter === 'all') return GASTRONOMY_PHOTOS;
    return GASTRONOMY_PHOTOS.filter((p) => p.category === galleryFilter);
  }, [galleryFilter]);

  const filterCounts = useMemo<Record<GalleryFilter, number>>(
    () => ({
      all: GASTRONOMY_PHOTOS.length,
      pratos: GASTRONOMY_PHOTOS.filter((p) => p.category === 'pratos').length,
      ambiente: GASTRONOMY_PHOTOS.filter((p) => p.category === 'ambiente').length,
      'manha-drinks': GASTRONOMY_PHOTOS.filter(
        (p) => p.category === 'manha-drinks',
      ).length,
    }),
    [],
  );

  const handleFilmstripScroll = useCallback(() => {
    const el = filmstripRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setFilmstripProgress(0);
      return;
    }
    setFilmstripProgress(Math.min(1, Math.max(0, el.scrollLeft / maxScroll)));
  }, []);

  const scrollFilmstripBy = useCallback((dir: -1 | 1) => {
    const el = filmstripRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.68, 320);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (galleryMode === 'filmstrip' && filmstripRef.current) {
      filmstripRef.current.scrollTo({ left: 0, behavior: 'auto' });
      setFilmstripProgress(0);
    }
  }, [galleryFilter, galleryMode]);

  const scrollToRestaurant = useCallback(() => {
    const target = document.getElementById('restaurante-mae-josefa');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-gastro-hero-line]', {
          yPercent: 114,
          rotateZ: 0.9,
          duration: 1.12,
          stagger: 0.12,
          ease: 'power4.out',
          clearProps: 'transform',
        });

        gsap.from('[data-gastro-hero-fade]', {
          y: 18,
          opacity: 0,
          duration: 0.92,
          stagger: 0.11,
          delay: 0.2,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      });

      return () => mm.revert();
    },
    { scope: pageRef },
  );

  // Dados estruturados Schema.org (Restaurant) para SEO
  const restaurantSchema = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: 'Restaurante Mãe Josefa — Itacaré Eco Resort',
    servesCuisine: ['Baiana', 'Regional Brasileira', 'Frutos do Mar'],
    url: `${SITE_URL}/gastronomia`,
    description: GASTRONOMY_PAGE_DATA.metaDescription,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Rodovia BA-001, Km 64 Condomínio Villa de São José',
      addressLocality: 'Itacaré',
      addressRegion: 'BA',
      postalCode: '45530-000',
      addressCountry: 'BR',
    },
  };

  return (
    <div ref={pageRef} className={styles.page}>
      <SeoSchema
        title={GASTRONOMY_PAGE_DATA.metaTitle}
        description={GASTRONOMY_PAGE_DATA.metaDescription}
        path="/gastronomia"
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: 'Gastronomia', path: '/gastronomia' },
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
      />

      {/* ================================================================
          1. HERO EDITORIAL ASSIMÉTRICO VERDE-MATA (Fiel à referência)
         ================================================================ */}
      <section
        ref={heroRef}
        aria-labelledby="heading-gastronomia-page"
        className={styles.heroSection}
      >
        {/* Fotografia do terraço à direita dissolvendo no verde-floresta à esquerda */}
        <div aria-hidden="true" className={styles.heroPhotoStage}>
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: heroImgY, scale: heroImgScale }
            }
            className={styles.heroPhotoInner}
          >
            <img
              src={GASTRONOMY_PAGE_DATA.heroPhoto.src}
              alt={GASTRONOMY_PAGE_DATA.heroPhoto.alt}
              width={GASTRONOMY_PAGE_DATA.heroPhoto.width}
              height={GASTRONOMY_PAGE_DATA.heroPhoto.height}
              className={styles.heroPhotoImg}
            />
          </motion.div>
          <div className={styles.heroPhotoDissolve} />
        </div>

        <div className={styles.heroContainer}>
          <div className={styles.heroCopyColumn}>
            <nav
              aria-label="Trilha de navegação"
              data-gastro-hero-fade
              className={styles.breadcrumb}
            >
              <Link to="/" className={styles.breadcrumbLink}>
                Início
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
              <span aria-current="page" className={styles.breadcrumbCurrent}>
                {GASTRONOMY_PAGE_DATA.navLabel}
              </span>
            </nav>

            <h1 id="heading-gastronomia-page" className={styles.heroHeadline}>
              <span className={styles.lineMask}>
                <span data-gastro-hero-line className={styles.lineInner}>
                  {GASTRONOMY_PAGE_DATA.heroTitleLine1}
                </span>
              </span>
              <span className={styles.lineMask}>
                <span data-gastro-hero-line className={styles.lineInner}>
                  {GASTRONOMY_PAGE_DATA.heroTitleLine2Start}
                  <em className={styles.headlineItalicLight}>
                    {GASTRONOMY_PAGE_DATA.heroTitleLine2Italic}
                  </em>
                </span>
              </span>
            </h1>

            <p data-gastro-hero-fade className={styles.heroBody}>
              {GASTRONOMY_PAGE_DATA.heroBody}
            </p>

            <div data-gastro-hero-fade>
              <button
                type="button"
                onClick={scrollToRestaurant}
                className={`group ${styles.heroScrollBtn}`}
              >
                <span>{GASTRONOMY_PAGE_DATA.heroCta}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                  strokeWidth={1.45}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>

        <TornEdgeDivider
          fill="#F3ECE1"
          underlayFill="#E6DAC7"
          className="absolute bottom-0 inset-x-0 z-20 -mb-px"
        />
      </section>

      {/* ================================================================
          2. RESTAURANTE MÃE JOSEFA — "Uma cozinha com alma baiana." (#F3ECE1)
         ================================================================ */}
      <section
        ref={storyRef}
        id="restaurante-mae-josefa"
        aria-labelledby="heading-mae-josefa"
        className={styles.storySection}
      >
        <AmbientCanopyLayer />

        <div aria-hidden="true" className={styles.paperBackdrop}>
          <div className={styles.paperNoise} />
          <div
            className={styles.paperGrain}
            style={{ backgroundImage: `url(${paperGrain})` }}
          />
          <div className={styles.vellumWaveRight} />
        </div>

        {/* Folhagem botânica em primeiro plano no canto inferior esquerdo (como na referência) */}
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { y: leafY }}
          className={styles.cornerLeafWrap}
        >
          <CornerBotanicalLeaf className="w-full h-auto" />
        </motion.div>

        <div className={styles.container}>
          <div className={styles.storyGrid}>
            {/* Coluna Esquerda: Narrativa do Restaurante Mãe Josefa + 3 pilares */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
              className={styles.storyCopyCol}
            >
              <p className={styles.sectionLabel}>
                {GASTRONOMY_PAGE_DATA.restaurantLabel}
              </p>

              <h2 id="heading-mae-josefa" className={styles.storyHeadline}>
                {GASTRONOMY_PAGE_DATA.restaurantTitleLine1}
                <br />
                {GASTRONOMY_PAGE_DATA.restaurantTitleLine2Start}
                <em className={styles.headlineItalicDark}>
                  {GASTRONOMY_PAGE_DATA.restaurantTitleLine2Italic}
                </em>
              </h2>

              <p className={styles.storyBody}>
                {GASTRONOMY_PAGE_DATA.restaurantBody1}
              </p>
              <p className={styles.storyBody}>
                {GASTRONOMY_PAGE_DATA.restaurantBody2}
              </p>

              {/* Tríade de pilares inspirada na referência */}
              <div className={styles.pillarsRow}>
                <div className={styles.pillarItem}>
                  <Leaf
                    className={styles.pillarIcon}
                    strokeWidth={1.3}
                    aria-hidden="true"
                  />
                  <span className={styles.pillarText}>
                    {GASTRONOMY_PAGE_DATA.pillars[0].label}
                  </span>
                </div>

                <div className={styles.pillarItem}>
                  <UtensilsCrossed
                    className={styles.pillarIcon}
                    strokeWidth={1.3}
                    aria-hidden="true"
                  />
                  <span className={styles.pillarText}>
                    {GASTRONOMY_PAGE_DATA.pillars[1].label}
                  </span>
                </div>

                <div className={styles.pillarItem}>
                  <Waves
                    className={styles.pillarIcon}
                    strokeWidth={1.3}
                    aria-hidden="true"
                  />
                  <span className={styles.pillarText}>
                    {GASTRONOMY_PAGE_DATA.pillars[2].label}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Coluna Direita: Par fotográfico escultórico (Moqueca + Drink tropical) */}
            <div className={styles.storyPhotoDuo}>
              <motion.button
                type="button"
                onClick={() =>
                  setLightboxState({ photos: GASTRONOMY_PHOTOS, index: 0 })
                }
                aria-label={`Ampliar: ${GASTRONOMY_PAGE_DATA.featuredDishPhoto.alt}`}
                style={prefersReducedMotion ? undefined : { y: dishY }}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, clipPath: 'inset(8% 0% 0% 0% round 20px)' }
                }
                whileInView={{
                  opacity: 1,
                  clipPath: 'inset(0% 0% 0% 0% round 20px)',
                }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1.0, ease: EDITORIAL_EASE }}
                className={`group ${styles.featuredDishCard}`}
              >
                <div className={styles.featuredBezel}>
                  <div className={styles.featuredDishViewport}>
                    <img
                      src={GASTRONOMY_PAGE_DATA.featuredDishPhoto.src}
                      alt={GASTRONOMY_PAGE_DATA.featuredDishPhoto.alt}
                      width={GASTRONOMY_PAGE_DATA.featuredDishPhoto.width}
                      height={GASTRONOMY_PAGE_DATA.featuredDishPhoto.height}
                      className={styles.featuredImg}
                    />
                    <span aria-hidden="true" className={styles.bentoHoverExpand}>
                      <Expand className="w-4 h-4" strokeWidth={1.45} />
                    </span>
                  </div>
                </div>
              </motion.button>

              <motion.button
                type="button"
                onClick={() =>
                  setLightboxState({ photos: GASTRONOMY_PHOTOS, index: 1 })
                }
                aria-label={`Ampliar: ${GASTRONOMY_PAGE_DATA.featuredDrinkPhoto.alt}`}
                style={prefersReducedMotion ? undefined : { y: drinkY }}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, clipPath: 'inset(8% 0% 0% 0% round 20px)' }
                }
                whileInView={{
                  opacity: 1,
                  clipPath: 'inset(0% 0% 0% 0% round 20px)',
                }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1.0, delay: 0.12, ease: EDITORIAL_EASE }}
                className={`group ${styles.featuredDrinkCard}`}
              >
                <div className={styles.featuredBezel}>
                  <div className={styles.featuredDrinkViewport}>
                    <img
                      src={GASTRONOMY_PAGE_DATA.featuredDrinkPhoto.src}
                      alt={GASTRONOMY_PAGE_DATA.featuredDrinkPhoto.alt}
                      width={GASTRONOMY_PAGE_DATA.featuredDrinkPhoto.width}
                      height={GASTRONOMY_PAGE_DATA.featuredDrinkPhoto.height}
                      className={styles.featuredImg}
                    />
                    <span aria-hidden="true" className={styles.bentoHoverExpand}>
                      <Expand className="w-4 h-4" strokeWidth={1.45} />
                    </span>
                  </div>
                </div>
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          3. GALERIA ROBUSTA & PERSUASIVA — "Descubra o sabor de Itacaré." (#152219)
         ================================================================ */}
      <section
        id="galeria-gastronomia"
        aria-labelledby="heading-galeria-gastronomia"
        className={styles.gallerySection}
      >
        <TornEdgeDivider
          fill="#F3ECE1"
          underlayFill="#E6DAC7"
          flip
          className="absolute top-0 inset-x-0 z-20 -mt-px"
        />

        <div aria-hidden="true" className={styles.galleryGlow} />

        <div className={styles.container}>
          <motion.header
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            className={styles.galleryIntro}
          >
            <p className={styles.galleryLabel}>
              {GASTRONOMY_PAGE_DATA.galleryLabel}
            </p>
            <h2
              id="heading-galeria-gastronomia"
              className={styles.galleryTitle}
            >
              {GASTRONOMY_PAGE_DATA.galleryTitle}
            </h2>
            <p className={styles.galleryLead}>
              {GASTRONOMY_PAGE_DATA.galleryLead}
            </p>
          </motion.header>

          {/* Barra interativa de filtros + alternância Mosaico / Trilho Panorâmico */}
          <div className={styles.galleryToolbar}>
            <div
              role="tablist"
              aria-label="Filtrar fotografias da gastronomia"
              className={styles.segmentedBarDark}
            >
              {FILTER_OPTIONS.map((opt) => {
                const isActive = galleryFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setGalleryFilter(opt.id)}
                    className={`${styles.segmentedItemDark} ${
                      isActive ? styles.segmentedItemDarkActive : ''
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="gastro-filter-pill"
                        transition={SPRING_SNAPPY}
                        aria-hidden="true"
                        className={styles.segmentedThumbDark}
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span>{opt.label}</span>
                      <span className={styles.filterCount}>
                        {filterCounts[opt.id]}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              role="tablist"
              aria-label="Modo de visualização da galeria"
              className={styles.viewModeSwitch}
            >
              <button
                type="button"
                role="tab"
                aria-selected={galleryMode === 'mosaic'}
                onClick={() => setGalleryMode('mosaic')}
                className={`${styles.viewModeBtn} ${
                  galleryMode === 'mosaic' ? styles.viewModeBtnActive : ''
                }`}
              >
                {galleryMode === 'mosaic' && (
                  <motion.span
                    layoutId="gastro-mode-pill"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className={styles.segmentedThumbDark}
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <LayoutGrid className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>Mosaico</span>
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={galleryMode === 'filmstrip'}
                onClick={() => setGalleryMode('filmstrip')}
                className={`${styles.viewModeBtn} ${
                  galleryMode === 'filmstrip' ? styles.viewModeBtnActive : ''
                }`}
              >
                {galleryMode === 'filmstrip' && (
                  <motion.span
                    layoutId="gastro-mode-pill"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className={styles.segmentedThumbDark}
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <GalleryHorizontalEnd
                    className="w-3.5 h-3.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>Trilho panorâmico</span>
                </span>
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {galleryMode === 'mosaic' ? (
              <motion.div
                key="gastro-mosaic"
                layout={!prefersReducedMotion}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                className={styles.bentoGrid}
              >
                <AnimatePresence mode="popLayout">
                  {filteredPhotos.map((photo, idx) => {
                    const total = filteredPhotos.length;
                    let spanClass = styles.bentoStandard;

                    if (total === 10) {
                      if (idx === 0 || idx === 6) spanClass = styles.bentoWide;
                      else if (idx === 1 || idx === 5) spanClass = styles.bentoAccent;
                      else spanClass = styles.bentoStandard;
                    } else if (total === 4) {
                      if (idx === 0) spanClass = styles.bentoWide;
                      else if (idx === 1) spanClass = styles.bentoAccent;
                      else spanClass = styles.bentoHalf;
                    } else if (total === 3) {
                      if (idx === 0) spanClass = styles.bentoFull;
                      else if (idx === 1) spanClass = styles.bentoWide;
                      else spanClass = styles.bentoAccent;
                    }

                    return (
                      <PureCulinaryTile
                        key={photo.id}
                        photo={photo}
                        spanClass={spanClass}
                        prefersReducedMotion={prefersReducedMotion}
                        onClick={() =>
                          setLightboxState({
                            photos: filteredPhotos,
                            index: idx,
                          })
                        }
                      />
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key="gastro-filmstrip"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                className={styles.filmstripWrapper}
              >
                <div
                  ref={filmstripRef}
                  onScroll={handleFilmstripScroll}
                  className={styles.filmstripTrack}
                >
                  {filteredPhotos.map((photo, idx) => (
                    <motion.button
                      key={`strip-${photo.id}`}
                      type="button"
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, y: 20, scale: 0.98 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        duration: 0.5,
                        delay: Math.min(idx * 0.05, 0.3),
                        ease: EDITORIAL_EASE,
                      }}
                      onClick={() =>
                        setLightboxState({
                          photos: filteredPhotos,
                          index: idx,
                        })
                      }
                      aria-label={`Ampliar foto: ${photo.alt}`}
                      className={`group ${styles.filmstripCard}`}
                    >
                      <div className={styles.filmstripBezel}>
                        <div className={styles.filmstripPhotoWrap}>
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            width={photo.width}
                            height={photo.height}
                            loading="lazy"
                            decoding="async"
                            className={styles.bentoImg}
                          />
                          <span
                            aria-hidden="true"
                            className={styles.bentoHoverExpand}
                          >
                            <Expand className="w-4 h-4" strokeWidth={1.45} />
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>

                <div className={styles.filmstripControls}>
                  <div className={styles.filmstripProgressTrack}>
                    <div
                      className={styles.filmstripProgressFill}
                      style={{
                        transform: `scaleX(${Math.max(0.14, filmstripProgress)})`,
                      }}
                    />
                  </div>

                  <div className={styles.filmstripArrows}>
                    <button
                      type="button"
                      onClick={() => scrollFilmstripBy(-1)}
                      aria-label="Rolar galeria para a esquerda"
                      className={styles.filmstripArrowBtn}
                    >
                      <ArrowLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollFilmstripBy(1)}
                      aria-label="Rolar galeria para a direita"
                      className={styles.filmstripArrowBtn}
                    >
                      <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Convite persuasivo final para reserva (funde-se ao Footer #152219) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            className={styles.closingBlock}
          >
            <h2 className={styles.closingHeadline}>
              {GASTRONOMY_PAGE_DATA.closingTitle}
            </h2>
            <p className={styles.closingBody}>
              {GASTRONOMY_PAGE_DATA.closingBody}
            </p>
            <ReserveButton
              ctaId="internal-reserve"
              variant="footer-premium"
              magnetic
            />
          </motion.div>
        </div>
      </section>

      <GastronomyLightbox
        photos={lightboxState?.photos ?? []}
        activeIndex={lightboxState?.index ?? null}
        onClose={() => setLightboxState(null)}
        onNavigate={(nextIdx) =>
          setLightboxState((prev) => (prev ? { ...prev, index: nextIdx } : null))
        }
        prefersReducedMotion={prefersReducedMotion}
      />
    </div>
  );
}
