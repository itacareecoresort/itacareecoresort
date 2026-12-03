import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Expand,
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
import { Link, Navigate, useParams } from 'react-router';
import paperGrain from '../assets/graphics/paper-grain.webp';
import {
  EXPERIENCE_SPACES,
  getExperienceBySlug,
  type ExperiencePhoto,
} from '../data/experiencias';
import { SITE_URL } from '../data/home';
import { AmbientCanopyLayer } from '../components/ui/AmbientCanopyLayer';
import { SeoSchema } from '../components/ui/SeoSchema';
import { TornEdgeDivider } from '../components/ui/TornEdgeDivider';
import styles from './ExperienciaDetalhePage.module.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
const SPRING_SNAPPY = { type: 'spring' as const, stiffness: 340, damping: 28 };

type PlateLayout =
  | 'solo'
  | 'full'
  | 'span7'
  | 'span5'
  | 'span6'
  | 'span4';

/**
 * Calcula o ritmo editorial exato de 12 colunas para cada quantidade de fotos (1 a 9),
 * respeitando a orientação natural (retrato vs paisagem) e sem deixar espaços órfãos.
 */
function computePlateLayouts(photos: ExperiencePhoto[]): PlateLayout[] {
  const total = photos.length;

  if (total === 1) return ['solo'];
  if (total === 2) return ['span6', 'span6'];

  if (total === 3) {
    const hasPortrait = photos.some((p) => p.orientation === 'portrait');
    return hasPortrait ? ['span7', 'span5', 'full'] : ['full', 'span7', 'span5'];
  }

  if (total === 4) {
    return ['span7', 'span5', 'span5', 'span7'];
  }

  if (total === 5) {
    return ['span7', 'span5', 'span4', 'span4', 'span4'];
  }

  if (total === 6) {
    // Caso Copa Baby (paisagem + retratos): alternância equilibrada de 12 colunas
    return ['span7', 'span5', 'span5', 'span7', 'span6', 'span6'];
  }

  if (total === 9) {
    // Caso Piscina: 2 + 3 + 2 + 2 = 9 placas perfeitamente preenchidas
    return [
      'span7',
      'span5',
      'span4',
      'span4',
      'span4',
      'span5',
      'span7',
      'span6',
      'span6',
    ];
  }

  // Fallback equilibrado para qualquer outra quantidade futura
  return photos.map((_, idx) => (idx % 2 === 0 ? 'span7' : 'span5'));
}

interface EditorialPlateProps {
  photo: ExperiencePhoto;
  layout: PlateLayout;
  index: number;
  prefersReducedMotion: boolean | null;
  onOpen: () => void;
}

function EditorialPlate({
  photo,
  layout,
  index,
  prefersReducedMotion,
  onOpen,
}: EditorialPlateProps) {
  const plateRef = useRef<HTMLButtonElement>(null);

  // Parallax diferencial suave vinculado ao scroll — cria profundidade viva ao folhear
  const { scrollYProgress } = useScroll({
    target: plateRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    mass: 0.85,
  });

  const isOdd = index % 2 === 1;
  const driftRange: [number, number] =
    layout === 'solo' || layout === 'full'
      ? [0, 0]
      : isOdd
        ? [16, -16]
        : [-12, 12];
  const plateDriftY = useTransform(smoothProgress, [0, 1], driftRange);
  const innerParallaxY = useTransform(smoothProgress, [0, 1], ['-4%', '4%']);

  // Reflexo quente sutil acompanhando o ponteiro
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);
  const smoothX = useSpring(pointerX, { stiffness: 170, damping: 28, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 170, damping: 28, mass: 0.5 });
  const sunbeamBg = useMotionTemplate`radial-gradient(380px circle at ${smoothX}% ${smoothY}%, rgba(255, 244, 214, 0.28) 0%, rgba(232, 199, 136, 0.08) 44%, rgba(255, 244, 214, 0) 74%)`;

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      if (prefersReducedMotion || !plateRef.current) return;
      const rect = plateRef.current.getBoundingClientRect();
      pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
      pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
    },
    [pointerX, pointerY, prefersReducedMotion],
  );

  const layoutClass =
    layout === 'solo'
      ? styles.plateSolo
      : layout === 'full'
        ? styles.plateFull
        : layout === 'span7'
          ? styles.plateSpan7
          : layout === 'span5'
            ? styles.plateSpan5
            : layout === 'span6'
              ? styles.plateSpan6
              : styles.plateSpan4;

  const ratioClass =
    photo.orientation === 'portrait'
      ? styles.ratioPortrait
      : layout === 'full'
        ? styles.ratioWide
        : layout === 'solo'
          ? styles.ratioSolo
          : styles.ratioLandscape;

  return (
    <motion.button
      ref={plateRef}
      type="button"
      onClick={onOpen}
      onPointerMove={handlePointerMove}
      aria-label={`Ampliar fotografia: ${photo.alt}`}
      style={prefersReducedMotion ? undefined : { y: plateDriftY }}
      initial={
        prefersReducedMotion
          ? false
          : { opacity: 0.01, clipPath: 'inset(7% 0% 0% 0% round 18px)' }
      }
      whileInView={{
        opacity: 1,
        clipPath: 'inset(0% 0% 0% 0% round 18px)',
      }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.95,
        delay: Math.min((index % 3) * 0.08, 0.2),
        ease: EDITORIAL_EASE,
      }}
      className={`group ${styles.plate} ${layoutClass}`}
    >
      <div className={styles.plateBezel}>
        <div className={`${styles.plateViewport} ${ratioClass}`}>
          <motion.div
            style={prefersReducedMotion ? undefined : { y: innerParallaxY }}
            className={styles.plateParallaxTrack}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading={index < 2 ? 'eager' : 'lazy'}
              decoding="async"
              className={styles.plateImg}
            />
          </motion.div>

          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              className={styles.sunbeamVeil}
              style={{ backgroundImage: sunbeamBg }}
            />
          )}

          <span aria-hidden="true" className={styles.expandChip}>
            <Expand className="w-4 h-4" strokeWidth={1.45} />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

interface ExperienceLightboxProps {
  title: string;
  photos: ExperiencePhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  prefersReducedMotion: boolean | null;
}

function ExperienceLightbox({
  title,
  photos,
  activeIndex,
  onClose,
  onNavigate,
  prefersReducedMotion,
}: ExperienceLightboxProps) {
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
          key="experience-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Galeria ampliada: ${title}`}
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
              <div className={styles.lightboxHeadingGroup}>
                <span className={styles.lightboxTitle}>{title}</span>
                {photos.length > 1 && (
                  <span className={styles.lightboxCounter}>
                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(photos.length).padStart(2, '0')}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar visualização ampliada"
                className={styles.lightboxClose}
              >
                <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className={styles.lightboxStage}>
              {photos.length > 1 && (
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
              )}

              <div className={styles.lightboxViewport}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhoto.id}
                    drag={
                      prefersReducedMotion || photos.length <= 1 ? false : 'x'
                    }
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={(_, info) => {
                      if (photos.length <= 1) return;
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

              {photos.length > 1 && (
                <button
                  type="button"
                  onClick={() => onNavigate((activeIndex + 1) % photos.length)}
                  aria-label="Próxima foto"
                  className={`${styles.lightboxNav} ${styles.lightboxNext}`}
                >
                  <ArrowRight className="w-5 h-5" strokeWidth={1.4} aria-hidden="true" />
                </button>
              )}
            </div>

            {photos.length > 1 && (
              <div className={styles.lightboxThumbs}>
                {photos.map((photo, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={`exp-lb-${photo.id}`}
                      type="button"
                      onClick={() => onNavigate(idx)}
                      aria-label={`Ir para fotografia ${idx + 1}`}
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
                          layoutId="exp-lightbox-ring"
                          transition={SPRING_SNAPPY}
                          aria-hidden="true"
                          className={styles.lightboxThumbRing}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export default function ExperienciaDetalhePage() {
  const { slug } = useParams<{ slug: string }>();
  const space = getExperienceBySlug(slug);
  const pageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Reseta o lightbox ao trocar de experiência pelo dropdown ou rodapé editorial
  useEffect(() => {
    setLightboxIndex(null);
  }, [slug]);

  useGSAP(
    () => {
      if (!space) return;
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-exp-title-reveal]', {
          yPercent: 112,
          rotateZ: 0.8,
          duration: 1.08,
          ease: 'power4.out',
          clearProps: 'transform',
        });

        gsap.from('[data-exp-lead-reveal]', {
          y: 18,
          opacity: 0,
          duration: 0.9,
          delay: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      });

      return () => mm.revert();
    },
    { scope: pageRef, dependencies: [slug] },
  );

  if (!space) {
    return <Navigate to="/experiencias" replace />;
  }

  const currentIdx = EXPERIENCE_SPACES.findIndex((s) => s.slug === space.slug);
  const prevSpace =
    EXPERIENCE_SPACES[
      (currentIdx - 1 + EXPERIENCE_SPACES.length) % EXPERIENCE_SPACES.length
    ];
  const nextSpace =
    EXPERIENCE_SPACES[(currentIdx + 1) % EXPERIENCE_SPACES.length];

  const layouts = computePlateLayouts(space.photos);

  const imageGallerySchema = {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: `${space.title} — Itacaré Eco Resort`,
    description: space.description,
    url: `${SITE_URL}/experiencias/${space.slug}`,
  };

  return (
    <div ref={pageRef} key={space.slug} className={styles.page}>
      <SeoSchema
        title={space.metaTitle}
        description={space.metaDescription}
        path={`/experiencias/${space.slug}`}
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: 'Experiências', path: '/experiencias' },
          { name: space.title, path: `/experiencias/${space.slug}` },
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(imageGallerySchema) }}
      />

      {/* Coroa botânica superior para leitura impecável da navbar transparente */}
      <div className={styles.navCrown}>
        <div aria-hidden="true" className={styles.navCrownGlow} />
        <div className={styles.navCrownInner}>
          <nav aria-label="Trilha de navegação" className={styles.breadcrumb}>
            <Link to="/" className={styles.breadcrumbLink}>
              Início
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-55" aria-hidden="true" />
            <Link to="/experiencias" className={styles.breadcrumbLink}>
              Experiências
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-55" aria-hidden="true" />
            <span aria-current="page" className={styles.breadcrumbCurrent}>
              {space.title}
            </span>
          </nav>
        </div>

        <TornEdgeDivider
          fill="#F3ECE1"
          underlayFill="#E6DAC7"
          className="absolute bottom-0 inset-x-0 z-10 -mb-px"
        />
      </div>

      {/* Palco editorial em papel artesanal: Título + Pequeno Texto + Galeria Viva */}
      <div className={styles.paperStage}>
        <AmbientCanopyLayer />

        <div aria-hidden="true" className={styles.paperBackdrop}>
          <div className={styles.paperNoise} />
          <div
            className={styles.paperGrain}
            style={{ backgroundImage: `url(${paperGrain})` }}
          />
        </div>

        <article className={styles.container}>
          <header className={styles.editorialHeader}>
            <h1 className={styles.headline}>
              <span className={styles.lineMask}>
                <span data-exp-title-reveal className={styles.lineInner}>
                  {space.title}
                </span>
              </span>
            </h1>

            <p data-exp-lead-reveal className={styles.leadText}>
              {space.description}
            </p>
          </header>

          {/* Galeria Editorial Viva (fotografias puras sem textos sobrepostos) */}
          <section
            aria-label={`Galeria fotográfica de ${space.title}`}
            className={styles.gallerySection}
          >
            <div
              className={
                space.photos.length === 1
                  ? styles.soloGrid
                  : styles.editorialGrid
              }
            >
              {space.photos.map((photo, idx) => (
                <EditorialPlate
                  key={photo.id}
                  photo={photo}
                  layout={layouts[idx] ?? 'span6'}
                  index={idx}
                  prefersReducedMotion={prefersReducedMotion}
                  onOpen={() => setLightboxIndex(idx)}
                />
              ))}
            </div>
          </section>

          {/* Navegação editorial contínua entre todas as experiências */}
          <nav
            aria-label="Navegar entre experiências"
            className={styles.pagerNav}
          >
            <Link
              to={`/experiencias/${prevSpace.slug}`}
              className={`group ${styles.pagerLink}`}
            >
              <span className={styles.pagerDirection}>
                <ArrowLeft
                  className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1"
                  strokeWidth={1.45}
                  aria-hidden="true"
                />
                <span>Anterior</span>
              </span>
              <span className={styles.pagerTitle}>{prevSpace.title}</span>
            </Link>

            <Link to="/experiencias" className={styles.pagerIndexLink}>
              Todas as experiências
            </Link>

            <Link
              to={`/experiencias/${nextSpace.slug}`}
              className={`group ${styles.pagerLink} ${styles.pagerLinkRight}`}
            >
              <span className={styles.pagerDirection}>
                <span>Próxima</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                  strokeWidth={1.45}
                  aria-hidden="true"
                />
              </span>
              <span className={styles.pagerTitle}>{nextSpace.title}</span>
            </Link>
          </nav>
        </article>
      </div>

      {/* Transição limpa do papel areia para o verde profundo do Footer */}
      <div className={styles.footerTransitionBand}>
        <TornEdgeDivider
          fill="#F3ECE1"
          underlayFill="#E6DAC7"
          flip
          className="w-full -mt-px"
        />
      </div>

      <ExperienceLightbox
        title={space.title}
        photos={space.photos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
        prefersReducedMotion={prefersReducedMotion}
      />
    </div>
  );
}
