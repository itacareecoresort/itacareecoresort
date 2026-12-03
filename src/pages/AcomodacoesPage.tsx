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
  type PanInfo,
} from 'motion/react';
import { Link } from 'react-router';
import paperGrain from '../assets/graphics/paper-grain.webp';
import {
  ACCOMMODATIONS_PAGE_DATA,
  HOME_CONTENT,
  OMNIBEES_URL,
  SITE_URL,
  type AccommodationItem,
  type SuiteGalleryEntry,
  type SuitePhotoMeta,
} from '../data/home';
import { SUITE_PICTURES } from '../data/suitePictures';
import { AmbientCanopyLayer } from '../components/ui/AmbientCanopyLayer';
import { ReserveButton } from '../components/ui/ReserveButton';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { SeoSchema } from '../components/ui/SeoSchema';
import { TornEdgeDivider } from '../components/ui/TornEdgeDivider';
import styles from './AcomodacoesPage.module.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
const SPRING_SNAPPY = { type: 'spring' as const, stiffness: 340, damping: 28 };
const HERO_ROTATION_MS = 5600;

const HERO_SLIDE_KEYS: readonly SuitePhotoMeta['key'][] = [
  'master-mar',
  'deluxe-varanda',
  'master-varanda',
  'master-capa',
];

type GalleryFilter = 'all' | 'suite-deluxe' | 'suite-master' | 'varandas' | 'interiores';
type GalleryMode = 'mosaic' | 'filmstrip';
type CompareFocus = 'both' | 'suite-deluxe' | 'suite-master';

interface LightboxPhoto {
  id: string;
  key: SuitePhotoMeta['key'];
  suiteName: string;
  area: string;
  caption: string;
  alt: string;
}

interface LightboxState {
  photos: LightboxPhoto[];
  index: number;
}

const FILTER_OPTIONS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'suite-deluxe', label: 'Suíte Deluxe' },
  { id: 'suite-master', label: 'Suíte Master' },
  { id: 'varandas', label: 'Varandas e vistas' },
  { id: 'interiores', label: 'Interiores' },
];

const COMPARE_MODES: { id: CompareFocus; label: string }[] = [
  { id: 'both', label: 'Comparar lado a lado' },
  { id: 'suite-deluxe', label: 'Foco na Deluxe' },
  { id: 'suite-master', label: 'Foco na Master' },
];

interface SuiteAtelierCardProps {
  suite: AccommodationItem;
  reversed?: boolean;
  prefersReducedMotion: boolean | null;
  onOpenLightbox: (photos: LightboxPhoto[], startIndex: number) => void;
}

function SuiteAtelierCard({
  suite,
  reversed = false,
  prefersReducedMotion,
  onOpenLightbox,
}: SuiteAtelierCardProps) {
  const rowRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const photos = suite.photos;
  const activePhoto = photos[activeIndex] ?? photos[0];

  // Respiração orgânica da moldura vinculada ao scroll
  const { scrollYProgress: rowProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });
  const smoothRow = useSpring(rowProgress, {
    stiffness: 85,
    damping: 26,
    mass: 0.85,
  });
  const frameScale = useTransform(smoothRow, [0, 0.45, 1], [0.965, 1, 1.01]);
  const innerParallaxY = useTransform(smoothRow, [0, 1], ['-3.5%', '3.5%']);

  // Reflexo solar reativo ao ponteiro
  const pointerX = useMotionValue(52);
  const pointerY = useMotionValue(42);
  const smoothX = useSpring(pointerX, { stiffness: 150, damping: 26, mass: 0.55 });
  const smoothY = useSpring(pointerY, { stiffness: 150, damping: 26, mass: 0.55 });
  const sheenBg = useMotionTemplate`radial-gradient(480px circle at ${smoothX}% ${smoothY}%, rgba(255, 244, 214, 0.34) 0%, rgba(232, 199, 136, 0.1) 42%, rgba(255, 244, 214, 0) 72%)`;

  const goTo = useCallback(
    (nextIndex: number) => {
      const normalized = (nextIndex + photos.length) % photos.length;
      setDirection(nextIndex >= activeIndex ? 1 : -1);
      setActiveIndex(normalized);
    },
    [activeIndex, photos.length],
  );

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      goTo(activeIndex + 1);
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      goTo(activeIndex - 1);
    }
  };

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
      pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
    },
    [pointerX, pointerY, prefersReducedMotion],
  );

  const handleExpand = () => {
    const mapped: LightboxPhoto[] = photos.map((p) => ({
      id: p.id,
      key: p.key,
      suiteName: suite.name,
      area: suite.area,
      caption: p.caption,
      alt: p.alt,
    }));
    onOpenLightbox(mapped, activeIndex);
  };

  return (
    <article
      ref={rowRef}
      id={suite.id}
      aria-labelledby={`suite-title-${suite.id}`}
      className={`${styles.suiteRow} ${reversed ? styles.suiteRowReversed : ''}`}
    >
      {/* Palco Fotográfico Interativo com Arquitetura Double-Bezel (tamanho idêntico para Deluxe e Master) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.92, ease: EDITORIAL_EASE }}
        className={styles.suiteMediaColumn}
      >
        <motion.div
          style={prefersReducedMotion ? undefined : { scale: frameScale }}
          className={styles.doubleBezelOuter}
        >
          <div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            className={styles.doubleBezelInner}
          >
            <motion.div
              style={prefersReducedMotion ? undefined : { y: innerParallaxY }}
              className={styles.stageParallaxInner}
            >
              <AnimatePresence initial={false} mode="popLayout" custom={direction}>
                <motion.div
                  key={activePhoto.id}
                  custom={direction}
                  drag={prefersReducedMotion ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={handleDragEnd}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: direction > 0 ? 36 : -36, scale: 1.035 }
                  }
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction > 0 ? -36 : 36, scale: 0.985 }
                  }
                  transition={{ duration: 0.54, ease: EDITORIAL_EASE }}
                  className={styles.stageSlide}
                >
                  <ResponsiveImage
                    picture={SUITE_PICTURES[activePhoto.key]}
                    alt={activePhoto.alt}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="block w-full h-full"
                    imgClassName={styles.stageImg}
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                className={styles.sunlightVeil}
                style={{ backgroundImage: sheenBg }}
              />
            )}

            {/* Controles limpos flutuantes na base da fotografia */}
            <div className={styles.stageControlsBar}>
              <button
                type="button"
                onClick={handleExpand}
                aria-label={`Ampliar foto da ${suite.name}`}
                className={styles.stageIconBtn}
              >
                <Expand className="w-4 h-4" strokeWidth={1.45} aria-hidden="true" />
              </button>

              <div className={styles.stageArrowGroup}>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1)}
                  aria-label={`Foto anterior da ${suite.name}`}
                  className={styles.stageIconBtn}
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.45} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1)}
                  aria-label={`Próxima foto da ${suite.name}`}
                  className={styles.stageIconBtn}
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={1.45} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Trilho limpo de miniaturas táteis (sem texto abaixo da fotografia) */}
        <div
          role="tablist"
          aria-label={`Galeria de fotos da ${suite.name}`}
          className={styles.thumbRail}
        >
          {photos.map((photo, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={photo.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Ver foto ${idx + 1} da ${suite.name}`}
                onClick={() => goTo(idx)}
                className={`${styles.thumbBtn} ${
                  isSelected ? styles.thumbBtnActive : ''
                }`}
              >
                <ResponsiveImage
                  picture={SUITE_PICTURES[photo.key]}
                  alt=""
                  sizes="120px"
                  className="block w-full h-full"
                  imgClassName={styles.thumbImg}
                />
                {isSelected && (
                  <motion.span
                    layoutId={`suite-thumb-ring-${suite.id}`}
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className={styles.thumbActiveRing}
                  />
                )}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Coluna Editorial da Suíte */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.28 }}
        transition={{ duration: 0.9, delay: 0.08, ease: EDITORIAL_EASE }}
        className={styles.suiteCopyColumn}
      >
        <h2 id={`suite-title-${suite.id}`} className={styles.suiteTitle}>
          {suite.name}
        </h2>

        <p className={styles.suiteDescription}>{suite.description}</p>

        <dl className={styles.specList}>
          <div className={styles.specRow}>
            <dt className={styles.specLabel}>Metragem</dt>
            <dd className={styles.specValue}>{suite.area}</dd>
          </div>
          <div className={styles.specRow}>
            <dt className={styles.specLabel}>Localização</dt>
            <dd className={styles.specValue}>{suite.locationNote}</dd>
          </div>
          <div className={styles.specRow}>
            <dt className={styles.specLabel}>Vista</dt>
            <dd className={styles.specValue}>{suite.viewNote}</dd>
          </div>
        </dl>

        {/* CTA Button-in-Button com física de mola levando diretamente à Omnibees */}
        <div className={styles.suiteCtaWrap}>
          <motion.a
            href={OMNIBEES_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-cta={`reserve-${suite.id}`}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.975 }}
            transition={{ type: 'spring', stiffness: 380, damping: 24 }}
            className={`group ${styles.buttonInButton}`}
          >
            <span>Reservar {suite.name}</span>
            <span aria-hidden="true" className={styles.buttonInButtonCircle}>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.6}
              />
            </span>
          </motion.a>
        </div>
      </motion.div>
    </article>
  );
}

interface GalleryLightboxProps {
  lightbox: LightboxState | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  prefersReducedMotion: boolean | null;
}

function GalleryLightbox({
  lightbox,
  onClose,
  onNavigate,
  prefersReducedMotion,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (!lightbox) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onNavigate((lightbox.index + 1) % lightbox.photos.length);
      }
      if (e.key === 'ArrowLeft') {
        onNavigate(
          (lightbox.index - 1 + lightbox.photos.length) % lightbox.photos.length,
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightbox, onClose, onNavigate]);

  if (typeof document === 'undefined') return null;

  const activePhoto = lightbox ? lightbox.photos[lightbox.index] : null;

  return createPortal(
    <AnimatePresence>
      {lightbox && activePhoto && (
        <motion.div
          key="suite-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Galeria ampliada: ${activePhoto.suiteName}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          onClick={onClose}
          className={styles.lightboxBackdrop}
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.96, y: 16 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 12 }
            }
            transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className={styles.lightboxShell}
          >
            {/* Cabeçalho minimalista */}
            <div className={styles.lightboxTopBar}>
              <div className={styles.lightboxMeta}>
                <span className={styles.lightboxSuiteName}>
                  {activePhoto.suiteName} · {activePhoto.area}
                </span>
                <span className={styles.lightboxCounter}>
                  {String(lightbox.index + 1).padStart(2, '0')} /{' '}
                  {String(lightbox.photos.length).padStart(2, '0')}
                </span>
              </div>

              <div className={styles.lightboxTopActions}>
                <a
                  href={OMNIBEES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.lightboxReserveLink}
                >
                  <span>Reservar</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar galeria ampliada"
                  className={styles.lightboxCloseBtn}
                >
                  <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Palco central com arraste horizontal */}
            <div className={styles.lightboxStage}>
              <button
                type="button"
                onClick={() =>
                  onNavigate(
                    (lightbox.index - 1 + lightbox.photos.length) %
                      lightbox.photos.length,
                  )
                }
                aria-label="Foto anterior"
                className={`${styles.lightboxNavBtn} ${styles.lightboxNavPrev}`}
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
                        onNavigate((lightbox.index + 1) % lightbox.photos.length);
                      } else if (info.offset.x > 50 || info.velocity.x > 300) {
                        onNavigate(
                          (lightbox.index - 1 + lightbox.photos.length) %
                            lightbox.photos.length,
                        );
                      }
                    }}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                    className={styles.lightboxImgFrame}
                  >
                    <ResponsiveImage
                      picture={SUITE_PICTURES[activePhoto.key]}
                      alt={activePhoto.alt}
                      sizes="92vw"
                      className="block w-full h-full"
                      imgClassName={styles.lightboxImg}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() =>
                  onNavigate((lightbox.index + 1) % lightbox.photos.length)
                }
                aria-label="Próxima foto"
                className={`${styles.lightboxNavBtn} ${styles.lightboxNavNext}`}
              >
                <ArrowRight className="w-5 h-5" strokeWidth={1.4} aria-hidden="true" />
              </button>
            </div>

            {/* Trilho inferior limpo de miniaturas */}
            <div className={styles.lightboxFooter}>
              <div className={styles.lightboxThumbStrip}>
                {lightbox.photos.map((photo, idx) => {
                  const isActive = idx === lightbox.index;
                  return (
                    <button
                      key={`lb-thumb-${photo.id}`}
                      type="button"
                      onClick={() => onNavigate(idx)}
                      aria-label={`Ir para foto ${idx + 1} da ${photo.suiteName}`}
                      className={`${styles.lightboxThumbBtn} ${
                        isActive ? styles.lightboxThumbBtnActive : ''
                      }`}
                    >
                      <ResponsiveImage
                        picture={SUITE_PICTURES[photo.key]}
                        alt=""
                        sizes="96px"
                        className="block w-full h-full"
                        imgClassName={styles.thumbImg}
                      />
                      {isActive && (
                        <motion.span
                          layoutId="lightbox-active-thumb"
                          transition={SPRING_SNAPPY}
                          aria-hidden="true"
                          className={styles.lightboxThumbRing}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

interface PureGalleryTileProps {
  entry: SuiteGalleryEntry;
  spanClass: string;
  prefersReducedMotion: boolean | null;
  onClick: () => void;
}

function PureGalleryTile({
  entry,
  spanClass,
  prefersReducedMotion,
  onClick,
}: PureGalleryTileProps) {
  const tileRef = useRef<HTMLButtonElement>(null);
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 28, mass: 0.45 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 28, mass: 0.45 });
  const tileGlow = useMotionTemplate`radial-gradient(360px circle at ${smoothX}% ${smoothY}%, rgba(255, 241, 208, 0.24) 0%, rgba(237, 213, 163, 0.06) 45%, rgba(255, 241, 208, 0) 75%)`;

  const handleMove = useCallback(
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
      onPointerMove={handleMove}
      onClick={onClick}
      aria-label={`Ampliar foto da ${entry.suiteName}: ${entry.alt}`}
      className={`group ${styles.bentoTile} ${spanClass}`}
    >
      <div className={styles.bentoInner}>
        <ResponsiveImage
          picture={SUITE_PICTURES[entry.key]}
          alt={entry.alt}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 45vw"
          className="block w-full h-full"
          imgClassName={styles.bentoImg}
        />

        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className={styles.tileSunlightVeil}
            style={{ backgroundImage: tileGlow }}
          />
        )}

        <span aria-hidden="true" className={styles.bentoHoverExpand}>
          <Expand className="w-4 h-4" strokeWidth={1.45} />
        </span>
      </div>
    </motion.button>
  );
}

export default function AcomodacoesPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const filmstripRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [compareFocus, setCompareFocus] = useState<CompareFocus>('both');
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('all');
  const [galleryMode, setGalleryMode] = useState<GalleryMode>('mosaic');
  const [filmstripProgress, setFilmstripProgress] = useState(0);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const suites = HOME_CONTENT.acomodacoes.items;
  const deluxeSuite = suites[0];
  const masterSuite = suites[1];
  const heroSlideKey = HERO_SLIDE_KEYS[heroSlideIdx] ?? HERO_SLIDE_KEYS[0];

  // Troca cinematográfica contínua de imagens na Hero (com respeito a prefers-reduced-motion)
  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % HERO_SLIDE_KEYS.length);
    }, HERO_ROTATION_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  // Parallax cinematográfico na abertura full-bleed
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothHeroScroll = useSpring(heroScroll, {
    stiffness: 90,
    damping: 26,
    mass: 0.8,
  });
  const heroBgY = useTransform(smoothHeroScroll, [0, 1], ['0%', '14%']);
  const heroBgScale = useTransform(smoothHeroScroll, [0, 1], [1.02, 1.1]);
  const heroCopyOpacity = useTransform(smoothHeroScroll, [0, 0.78], [1, 0.2]);

  // Filtro dinâmico da galeria
  const filteredGallery = useMemo<readonly SuiteGalleryEntry[]>(() => {
    const entries = ACCOMMODATIONS_PAGE_DATA.galleryEntries;
    if (galleryFilter === 'all') return entries;
    if (galleryFilter === 'suite-deluxe' || galleryFilter === 'suite-master') {
      return entries.filter((item) => item.suiteId === galleryFilter);
    }
    return entries.filter((item) => item.space === galleryFilter);
  }, [galleryFilter]);

  const filterCounts = useMemo<Record<GalleryFilter, number>>(() => {
    const entries = ACCOMMODATIONS_PAGE_DATA.galleryEntries;
    return {
      all: entries.length,
      'suite-deluxe': entries.filter((e) => e.suiteId === 'suite-deluxe').length,
      'suite-master': entries.filter((e) => e.suiteId === 'suite-master').length,
      varandas: entries.filter((e) => e.space === 'varandas').length,
      interiores: entries.filter((e) => e.space === 'interiores').length,
    };
  }, []);

  const handleOpenGalleryLightbox = useCallback(
    (entries: readonly SuiteGalleryEntry[], startIndex: number) => {
      const photos: LightboxPhoto[] = entries.map((entry) => ({
        id: entry.id,
        key: entry.key,
        suiteName: entry.suiteName,
        area: entry.area,
        caption: entry.caption,
        alt: entry.alt,
      }));
      setLightbox({ photos, index: startIndex });
    },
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

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-acom-hero-line]', {
          yPercent: 112,
          rotateZ: 0.9,
          duration: 1.15,
          stagger: 0.12,
          ease: 'power4.out',
          clearProps: 'transform',
        });

        gsap.from('[data-acom-hero-fade]', {
          y: 20,
          opacity: 0,
          duration: 0.95,
          stagger: 0.12,
          delay: 0.22,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      });

      return () => mm.revert();
    },
    { scope: pageRef },
  );

  // Dados estruturados Schema.org (Suite) para SEO
  const accommodationsSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Acomodações do Itacaré Eco Resort',
    url: `${SITE_URL}/acomodacoes`,
    itemListElement: suites.map((suite, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Suite',
        name: suite.name,
        description: suite.description,
        floorSize: {
          '@type': 'QuantitativeValue',
          value: suite.id === 'suite-deluxe' ? 36 : 45,
          unitCode: 'MTK',
        },
        url: `${SITE_URL}/acomodacoes#${suite.id}`,
      },
    })),
  };

  return (
    <div ref={pageRef} className={styles.page}>
      <SeoSchema
        title={ACCOMMODATIONS_PAGE_DATA.metaTitle}
        description={ACCOMMODATIONS_PAGE_DATA.metaDescription}
        path="/acomodacoes"
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: 'Acomodações', path: '/acomodacoes' },
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(accommodationsSchema) }}
      />

      {/* ================================================================
          1. ABERTURA FULL-BLEED COM TROCA CINEMATOGRÁFICA DE IMAGENS
         ================================================================ */}
      <section
        ref={heroRef}
        aria-labelledby="heading-acomodacoes-page"
        className={styles.heroSection}
      >
        <motion.div
          aria-hidden="true"
          style={
            prefersReducedMotion
              ? undefined
              : { y: heroBgY, scale: heroBgScale }
          }
          className={styles.heroBgLayer}
        >
          <AnimatePresence mode="sync">
            <motion.div
              key={heroSlideKey}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 1.08 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 1.02 }
              }
              transition={{
                opacity: { duration: 1.45, ease: EDITORIAL_EASE },
                scale: { duration: 6.2, ease: 'easeOut' },
              }}
              className={styles.heroPhotoSlide}
            >
              <ResponsiveImage
                picture={SUITE_PICTURES[heroSlideKey]}
                alt="Varanda das suítes do Itacaré Eco Resort voltada à Mata Atlântica e ao mar em Itacaré, Bahia"
                sizes="100vw"
                priority
                className="block w-full h-full"
                imgClassName={styles.heroPhotoImg}
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <div aria-hidden="true" className={styles.heroScrim} />

        <motion.div
          style={prefersReducedMotion ? undefined : { opacity: heroCopyOpacity }}
          className={styles.heroContainer}
        >
          <nav
            aria-label="Trilha de navegação"
            data-acom-hero-fade
            className={styles.breadcrumb}
          >
            <Link to="/" className={styles.breadcrumbLink}>
              Início
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
            <span aria-current="page" className={styles.breadcrumbCurrent}>
              {ACCOMMODATIONS_PAGE_DATA.navLabel}
            </span>
          </nav>

          <div className={styles.heroTitleBlock}>
            <h1 id="heading-acomodacoes-page" className={styles.heroHeadline}>
              <span className={styles.lineMask}>
                <span data-acom-hero-line className={styles.lineInner}>
                  Suítes abraçadas pela mata
                </span>
              </span>
              <span className={styles.lineMask}>
                <span data-acom-hero-line className={styles.lineInner}>
                  e pela brisa do mar.
                </span>
              </span>
            </h1>

            <p data-acom-hero-fade className={styles.heroSubtitle}>
              {ACCOMMODATIONS_PAGE_DATA.heroSubtitle}
            </p>
          </div>
        </motion.div>

        <TornEdgeDivider
          fill="#F3ECE1"
          underlayFill="#E6DAC7"
          className="absolute bottom-0 inset-x-0 z-20 -mb-px"
        />
      </section>

      {/* ================================================================
          2. ATELIÊ INTERATIVO DAS SUÍTES + COMPARADOR (Papel Artesanal #F3ECE1)
         ================================================================ */}
      <div className={styles.paperContinuum}>
        <AmbientCanopyLayer />

        <div aria-hidden="true" className={styles.paperBackdrop}>
          <div className={styles.paperNoise} />
          <div
            className={styles.paperGrain}
            style={{ backgroundImage: `url(${paperGrain})` }}
          />
        </div>

        <section
          aria-label="Nossas categorias de suítes"
          className={styles.atelierSection}
        >
          <div className={styles.container}>
            <div className={styles.suiteStack}>
              <SuiteAtelierCard
                suite={deluxeSuite}
                prefersReducedMotion={prefersReducedMotion}
                onOpenLightbox={(photos, index) => setLightbox({ photos, index })}
              />

              <SuiteAtelierCard
                suite={masterSuite}
                reversed
                prefersReducedMotion={prefersReducedMotion}
                onOpenLightbox={(photos, index) => setLightbox({ photos, index })}
              />
            </div>
          </div>
        </section>

        {/* Comparador Interativo das duas categorias */}
        <section
          aria-labelledby="heading-comparar-suites"
          className={styles.compareSection}
        >
          <div className={styles.container}>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.88, ease: EDITORIAL_EASE }}
              className={styles.compareHeader}
            >
              <div className={styles.compareHeaderCopy}>
                <h2 id="heading-comparar-suites" className={styles.sectionHeading}>
                  {ACCOMMODATIONS_PAGE_DATA.compareTitle}
                </h2>
                <p className={styles.sectionLead}>
                  {ACCOMMODATIONS_PAGE_DATA.compareLead}
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Modo de comparação das suítes"
                className={styles.segmentedBarLight}
              >
                {COMPARE_MODES.map((mode) => {
                  const isActive = compareFocus === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setCompareFocus(mode.id)}
                      className={`${styles.segmentedItemLight} ${
                        isActive ? styles.segmentedItemLightActive : ''
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="compare-mode-pill"
                          transition={SPRING_SNAPPY}
                          aria-hidden="true"
                          className={styles.segmentedThumbLight}
                        />
                      )}
                      <span className="relative z-10">{mode.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Matriz arquitetônica em Double-Bezel */}
            <div className={styles.compareBezelOuter}>
              <div className={styles.compareBezelInner}>
                <div className={styles.compareGridHeader}>
                  <span className={styles.compareColLabel}>Característica</span>
                  <span
                    className={`${styles.compareSuiteHeading} ${
                      compareFocus === 'suite-master' ? styles.compareMuted : ''
                    }`}
                  >
                    Suíte Deluxe
                  </span>
                  <span
                    className={`${styles.compareSuiteHeading} ${
                      compareFocus === 'suite-deluxe' ? styles.compareMuted : ''
                    }`}
                  >
                    Suíte Master
                  </span>
                </div>

                {ACCOMMODATIONS_PAGE_DATA.comparisonRows.map((row) => (
                  <div key={row.label} className={styles.compareGridRow}>
                    <div className={styles.compareRowLabel}>{row.label}</div>
                    <div
                      className={`${styles.compareCell} ${
                        compareFocus === 'suite-deluxe'
                          ? styles.compareCellHighlighted
                          : compareFocus === 'suite-master'
                            ? styles.compareMuted
                            : ''
                      }`}
                    >
                      <span className={styles.compareMobileTag}>Suíte Deluxe</span>
                      {row.deluxe}
                    </div>
                    <div
                      className={`${styles.compareCell} ${
                        compareFocus === 'suite-master'
                          ? styles.compareCellHighlighted
                          : compareFocus === 'suite-deluxe'
                            ? styles.compareMuted
                            : ''
                      }`}
                    >
                      <span className={styles.compareMobileTag}>Suíte Master</span>
                      {row.master}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ================================================================
          3. GALERIA DINÂMICA IMERSIVA — FOTOGRAFIA COMO PROTAGONISTA ABSOLUTA
         ================================================================ */}
      <section
        id="galeria-dinamica"
        aria-labelledby="heading-galeria-suites"
        className={styles.gallerySection}
      >
        <TornEdgeDivider
          fill="#F3ECE1"
          underlayFill="#E6DAC7"
          flip
          className="absolute top-0 inset-x-0 z-20 -mt-px"
        />

        <div aria-hidden="true" className={styles.galleryGlowTop} />

        <div className={styles.container}>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            className={styles.galleryHeader}
          >
            <div className={styles.galleryHeaderCopy}>
              <h2 id="heading-galeria-suites" className={styles.galleryHeading}>
                {ACCOMMODATIONS_PAGE_DATA.galleryTitle}
              </h2>
              <p className={styles.galleryLead}>
                {ACCOMMODATIONS_PAGE_DATA.galleryLead}
              </p>
            </div>

            {/* Controles dinâmicos: Filtros + Alternador de Visualização */}
            <div className={styles.galleryToolbar}>
              <div
                role="tablist"
                aria-label="Filtrar galeria de fotografias"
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
                          layoutId="gallery-filter-pill"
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
                      layoutId="gallery-mode-pill"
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
                      layoutId="gallery-mode-pill"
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
          </motion.div>

          {/* Área Dinâmica da Galeria: Fotografias limpas, zero textos sobrepostos */}
          <AnimatePresence mode="wait">
            {galleryMode === 'mosaic' ? (
              <motion.div
                key="mode-mosaic"
                layout={!prefersReducedMotion}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                className={styles.bentoGrid}
              >
                <AnimatePresence mode="popLayout">
                  {filteredGallery.map((entry, idx) => {
                    const total = filteredGallery.length;
                    let spanClass = styles.bentoStandard;

                    if (total === 10) {
                      if (idx === 0) spanClass = styles.bentoHero;
                      else if (idx === 1 || idx === 5) spanClass = styles.bentoTall;
                      else if (idx === 6) spanClass = styles.bentoWide;
                      else spanClass = styles.bentoStandard;
                    } else if (total === 5) {
                      if (idx === 0) spanClass = styles.bentoHero;
                      else if (idx === 1) spanClass = styles.bentoTall;
                      else spanClass = styles.bentoStandard;
                    } else if (total === 4) {
                      if (idx === 0) spanClass = styles.bentoHero;
                      else if (idx === 1) spanClass = styles.bentoTall;
                      else spanClass = styles.bentoHalf;
                    } else if (total === 6) {
                      if (idx === 0) spanClass = styles.bentoHero;
                      else if (idx === 1 || idx === 2) spanClass = styles.bentoTall;
                      else if (idx === 3) spanClass = styles.bentoWide;
                      else spanClass = styles.bentoHalf;
                    }

                    return (
                      <PureGalleryTile
                        key={entry.id}
                        entry={entry}
                        spanClass={spanClass}
                        prefersReducedMotion={prefersReducedMotion}
                        onClick={() =>
                          handleOpenGalleryLightbox(filteredGallery, idx)
                        }
                      />
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key="mode-filmstrip"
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
                  {filteredGallery.map((entry, idx) => (
                    <motion.button
                      key={`strip-${entry.id}`}
                      type="button"
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, y: 20, scale: 0.98 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        duration: 0.52,
                        delay: Math.min(idx * 0.05, 0.3),
                        ease: EDITORIAL_EASE,
                      }}
                      onClick={() =>
                        handleOpenGalleryLightbox(filteredGallery, idx)
                      }
                      aria-label={`Ampliar foto da ${entry.suiteName}: ${entry.alt}`}
                      className={`group ${styles.filmstripCard}`}
                    >
                      <div className={styles.filmstripBezel}>
                        <div className={styles.filmstripPhotoWrap}>
                          <ResponsiveImage
                            picture={SUITE_PICTURES[entry.key]}
                            alt={entry.alt}
                            sizes="(max-width: 768px) 88vw, 48vw"
                            className="block w-full h-full"
                            imgClassName={styles.bentoImg}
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

                {/* Barra de progresso e setas cinéticas do trilho panorâmico */}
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
        </div>
      </section>

      {/* ================================================================
          4. ENCERRAMENTO SERENO + EXPLORE MAIS (Funde-se ao Footer #152219)
         ================================================================ */}
      <section
        aria-labelledby="heading-acomodacoes-closing"
        className={styles.closingSection}
      >
        <div aria-hidden="true" className={styles.closingGlow} />

        <div className={styles.container}>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            className={styles.closingInner}
          >
            <h2
              id="heading-acomodacoes-closing"
              className={styles.closingHeadline}
            >
              {ACCOMMODATIONS_PAGE_DATA.closingTitle}
            </h2>

            <p className={styles.closingBody}>
              {ACCOMMODATIONS_PAGE_DATA.closingBody}
            </p>

            <ReserveButton
              ctaId="internal-reserve"
              variant="footer-premium"
              magnetic
            />
          </motion.div>

          <nav
            aria-label="Continuar explorando o Itacaré Eco Resort"
            className={styles.relatedGrid}
          >
            {ACCOMMODATIONS_PAGE_DATA.relatedLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`group ${styles.relatedItem}`}
              >
                <div>
                  <span className={styles.relatedTitle}>{item.label}</span>
                  <span className={styles.relatedNote}>{item.note}</span>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-[#EDD5A3]/75 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                  strokeWidth={1.45}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* Lightbox imersivo em tela cheia */}
      <GalleryLightbox
        lightbox={lightbox}
        onClose={() => setLightbox(null)}
        onNavigate={(nextIndex) =>
          setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
        prefersReducedMotion={prefersReducedMotion}
      />
    </div>
  );
}
