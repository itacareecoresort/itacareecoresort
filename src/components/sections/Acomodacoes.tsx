import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Maximize2,
  Users,
  X,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type PanInfo,
} from 'motion/react';
import { Link } from 'react-router';

import paperGrain from '../../assets/graphics/paper-grain.webp';
import {
  HOME_CONTENT,
  OMNIBEES_URL,
  type AccommodationItem,
} from '../../data/home';
import { SUITE_PICTURES } from '../../data/suitePictures';
import { ResponsiveImage } from '../ui/ResponsiveImage';
import styles from './Acomodacoes.module.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

/** Sombra orgânica de palmeira projetada sobre o papel artesanal */
function PalmShadowSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 340"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M-20 -10 C75 45, 165 110, 295 215 C220 148, 128 88, -20 -10 Z" />
      <path d="M40 28 C120 10, 215 15, 315 58 C220 36, 130 34, 40 28 Z" />
      <path d="M72 52 C160 52, 260 72, 368 128 C264 88, 170 72, 72 52 Z" />
      <path d="M110 82 C195 96, 290 132, 392 204 C290 152, 200 116, 110 82 Z" />
      <path d="M148 114 C222 142, 304 192, 378 274 C294 206, 224 162, 148 114 Z" />
      <path d="M58 64 C42 135, 38 205, 58 292 C58 208, 66 138, 58 64 Z" />
      <path d="M98 92 C92 162, 102 230, 138 308 C118 228, 112 162, 98 92 Z" />
      <path d="M140 124 C146 190, 166 248, 214 322 C178 248, 162 190, 140 124 Z" />
      <path d="M12 12 C-6 78, -8 148, 4 230 C8 150, 18 82, 12 12 Z" />
    </svg>
  );
}

/** Silhueta aquarelada suave da copa da Mata Atlântica no canto inferior esquerdo */
function ForestWatercolorSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 540 260"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        opacity="0.5"
        d="M0 260 L0 120 C22 104, 46 98, 68 112 C86 86, 122 82, 148 104 C166 86, 198 88, 218 112 C244 102, 272 114, 290 136 C318 124, 352 136, 374 162 C404 156, 434 172, 456 196 C486 194, 514 214, 540 242 L540 260 Z"
      />
      <path
        opacity="0.7"
        d="M0 260 L0 156 C24 136, 54 132, 82 148 C108 122, 148 124, 174 152 C202 138, 236 146, 258 172 C288 162, 322 174, 344 198 C374 192, 404 208, 428 230 C456 228, 484 242, 504 260 Z"
      />
      <path
        opacity="0.88"
        d="M-10 260 L-10 184 C16 168, 44 166, 68 182 C92 162, 130 166, 152 190 C180 180, 214 192, 236 216 C264 210, 296 222, 318 244 C346 242, 374 250, 396 260 Z"
      />
    </svg>
  );
}

interface SuiteRowProps {
  suite: AccommodationItem;
  onOpenModal: (initialPhotoIndex: number) => void;
  prefersReducedMotion: boolean | null;
}

function SuiteEditorialRow({
  suite,
  onOpenModal,
  prefersReducedMotion,
}: SuiteRowProps) {
  // No card horizontal (16:10), priorizamos fotos landscape para enquadramento perfeito;
  // todas as 5 fotos (incluindo detalhes verticais) abrem em tela completa no pop-up "Saiba mais".
  const cardPhotos = suite.photos.filter((p) => p.orientation === 'landscape');
  const [photoIdx, setPhotoIdx] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const frameRef = useRef<HTMLDivElement>(null);
  const draggedRef = useRef(false);

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(45);
  const smoothX = useSpring(pointerX, { stiffness: 150, damping: 26, mass: 0.55 });
  const smoothY = useSpring(pointerY, { stiffness: 150, damping: 26, mass: 0.55 });
  const sunbeamBg = useMotionTemplate`radial-gradient(440px circle at ${smoothX}% ${smoothY}%, rgba(255, 243, 214, 0.34) 0%, rgba(232, 199, 136, 0.11) 38%, rgba(255, 243, 214, 0) 70%)`;

  const currentPhoto = cardPhotos[photoIdx] ?? suite.photos[0];

  const stepPhoto = useCallback(
    (delta: 1 | -1, e?: React.MouseEvent) => {
      e?.stopPropagation();
      setSlideDir(delta);
      setPhotoIdx((prev) => (prev + delta + cardPhotos.length) % cardPhotos.length);
    },
    [cardPhotos.length],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || !frameRef.current) return;
      const rect = frameRef.current.getBoundingClientRect();
      pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
      pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
    },
    [pointerX, pointerY, prefersReducedMotion],
  );

  const handleDragEnd = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (Math.abs(info.offset.x) > 42 || Math.abs(info.velocity.x) > 320) {
        draggedRef.current = true;
        stepPhoto(info.offset.x < 0 ? 1 : -1);
        window.setTimeout(() => {
          draggedRef.current = false;
        }, 120);
      }
    },
    [stepPhoto],
  );

  const openModalAtCurrent = useCallback(() => {
    if (draggedRef.current) return;
    const fullIndex = suite.photos.findIndex((p) => p.id === currentPhoto.id);
    onOpenModal(fullIndex >= 0 ? fullIndex : 0);
  }, [currentPhoto.id, onOpenModal, suite.photos]);

  const SpecIcon = suite.id === 'suite-deluxe' ? Users : Compass;

  return (
    <article data-ac-suite-row className={styles.suiteRow}>
      {/* Moldura Fotográfica Limpa — apenas as setinhas sutis de navegação */}
      <div data-ac-photo-reveal className={styles.photoStageOuter}>
        <div
          ref={frameRef}
          onPointerMove={handlePointerMove}
          onClick={openModalAtCurrent}
          role="group"
          aria-roledescription="Galeria da acomodação"
          aria-label={`Fotos da ${suite.name} — clique para ver detalhes`}
          className={styles.photoFrame}
        >
          <div data-ac-window-parallax className={styles.photoWindowParallax}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={currentPhoto.id}
                drag={prefersReducedMotion ? false : 'x'}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.14}
                onDragEnd={handleDragEnd}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        clipPath:
                          slideDir === 1
                            ? 'inset(0% 0% 0% 100%)'
                            : 'inset(0% 100% 0% 0%)',
                      }
                }
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0.42, scale: 0.985 }
                }
                transition={{ duration: 0.74, ease: EDITORIAL_EASE }}
                className={styles.photoSlide}
              >
                <motion.div
                  initial={prefersReducedMotion ? false : { scale: 1.07 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.05, ease: EDITORIAL_EASE }}
                  className={styles.photoScaleInner}
                >
                  <ResponsiveImage
                    picture={SUITE_PICTURES[currentPhoto.key]}
                    alt={currentPhoto.alt}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 54vw, 38vw"
                    className="block w-full h-full pointer-events-none select-none"
                    imgClassName={styles.photoImg}
                  />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              className={styles.sunbeamOverlay}
              style={{ backgroundImage: sunbeamBg }}
            />
          )}

          {/* Apenas as setinhas sutis de indicação no canto inferior direito */}
          <div
            className={styles.photoArrowsWrap}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={(e) => stepPhoto(-1, e)}
              aria-label={`Foto anterior da ${suite.name}`}
              className={styles.photoMiniBtn}
            >
              <ChevronLeft className="w-3.5 h-3.5" strokeWidth={1.7} />
            </button>
            <button
              type="button"
              onClick={(e) => stepPhoto(1, e)}
              aria-label={`Próxima foto da ${suite.name}`}
              className={styles.photoMiniBtn}
            >
              <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </div>

      {/* Coluna Editorial da Suíte */}
      <div className={styles.suiteInfo}>
        <div data-ac-info-stagger className={styles.suiteTitleRow}>
          <h3 className={styles.suiteTitle}>{suite.name}</h3>
          <span aria-hidden="true" className={styles.suiteIndexTag}>
            {suite.index}
          </span>
        </div>

        <div data-ac-info-stagger className={styles.specsInline}>
          <span className={styles.specChip}>
            <Maximize2
              className={styles.specIcon}
              strokeWidth={1.35}
              aria-hidden="true"
            />
            <span>{suite.area}</span>
          </span>
          <span aria-hidden="true" className={styles.specDot} />
          <span className={styles.specChip}>
            <SpecIcon
              className={styles.specIcon}
              strokeWidth={1.35}
              aria-hidden="true"
            />
            <span>{suite.badgeText}</span>
          </span>
        </div>

        <p data-ac-info-stagger className={styles.suiteDescription}>
          {suite.description}
        </p>

        <div data-ac-info-stagger>
          <motion.button
            type="button"
            onClick={openModalAtCurrent}
            initial="rest"
            whileHover="hover"
            whileTap={{ scale: 0.985 }}
            className={styles.detailLinkBtn}
          >
            <span>{HOME_CONTENT.acomodacoes.detailCtaLabel}</span>
            <span aria-hidden="true" className={styles.ctaArrowPortal}>
              <motion.span
                variants={{
                  rest: { x: 0, opacity: 1 },
                  hover: { x: 16, opacity: 0 },
                }}
                transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                className="inline-flex"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={1.3} />
              </motion.span>
              <motion.span
                variants={{
                  rest: { x: -16, opacity: 0 },
                  hover: { x: 0, opacity: 1 },
                }}
                transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                className="absolute inline-flex"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={1.3} />
              </motion.span>
            </span>
          </motion.button>
        </div>
      </div>
    </article>
  );
}

export function Acomodacoes() {
  const { acomodacoes } = HOME_CONTENT;
  const suites = acomodacoes.items;
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Estado do Pop-up Minimalista "Saiba mais"
  const [modalSuiteId, setModalSuiteId] = useState<AccommodationItem['id'] | null>(null);
  const [modalPhotoIdx, setModalPhotoIdx] = useState(0);

  const modalSuite = suites.find((s) => s.id === modalSuiteId) ?? null;

  const openSuiteModal = useCallback(
    (suiteId: AccommodationItem['id'], initialPhotoIndex = 0) => {
      setModalSuiteId(suiteId);
      setModalPhotoIdx(initialPhotoIndex);
    },
    [],
  );

  const closeSuiteModal = useCallback(() => {
    setModalSuiteId(null);
  }, []);

  // Navegação por teclado e trava de rolagem enquanto o pop-up estiver aberto
  useEffect(() => {
    if (!modalSuite) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeSuiteModal();
      } else if (e.key === 'ArrowRight') {
        setModalPhotoIdx((prev) => (prev + 1) % modalSuite.photos.length);
      } else if (e.key === 'ArrowLeft') {
        setModalPhotoIdx(
          (prev) => (prev - 1 + modalSuite.photos.length) % modalSuite.photos.length,
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [closeSuiteModal, modalSuite]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Parallax multi-plano + brisa suave nas sombras de palmeira e aquarela da mata
        gsap.fromTo(
          '[data-ac-palm-left]',
          { yPercent: -5, rotation: -1.6 },
          {
            yPercent: 7,
            rotation: 1.4,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          },
        );

        gsap.fromTo(
          '[data-ac-palm-right]',
          { yPercent: 6, rotation: 1.5 },
          {
            yPercent: -6,
            rotation: -1.5,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          },
        );

        gsap.fromTo(
          '[data-ac-forest-wash]',
          { yPercent: 6 },
          {
            yPercent: -4,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );

        // 2. Coreografia de entrada da coluna editorial esquerda
        gsap.from('[data-ac-eyebrow]', {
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

        gsap.from('[data-ac-line]', {
          yPercent: 118,
          rotateZ: 1.1,
          duration: 1.15,
          stagger: 0.13,
          ease: 'power4.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });

        gsap.from('[data-ac-left-copy]', {
          y: 22,
          opacity: 0,
          duration: 0.95,
          stagger: 0.13,
          delay: 0.22,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        });

        // 3. Entrada coreografada + window-parallax independente em cada suíte
        const rows = gsap.utils.toArray<HTMLElement>('[data-ac-suite-row]');
        rows.forEach((row, idx) => {
          const photo = row.querySelector<HTMLElement>('[data-ac-photo-reveal]');
          const windowParallax = row.querySelector<HTMLElement>(
            '[data-ac-window-parallax]',
          );
          const infoItems = row.querySelectorAll<HTMLElement>(
            '[data-ac-info-stagger]',
          );

          if (photo) {
            gsap.fromTo(
              photo,
              { clipPath: 'inset(8% 0% 0% 0% round 14px)', opacity: 0.82 },
              {
                clipPath: 'inset(0% 0% 0% 0% round 14px)',
                opacity: 1,
                duration: 1.15,
                delay: idx * 0.1,
                ease: 'power3.out',
                clearProps: 'clipPath,opacity',
                scrollTrigger: {
                  trigger: row,
                  start: 'top 84%',
                  once: true,
                },
              },
            );
          }

          if (windowParallax) {
            gsap.fromTo(
              windowParallax,
              { yPercent: -3.5 },
              {
                yPercent: 3.5,
                ease: 'none',
                scrollTrigger: {
                  trigger: row,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              },
            );
          }

          if (infoItems.length > 0) {
            gsap.from(infoItems, {
              y: 18,
              opacity: 0,
              duration: 0.85,
              stagger: 0.075,
              delay: 0.12 + idx * 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: row,
                start: 'top 82%',
                once: true,
              },
            });
          }
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const modalCurrentPhoto = modalSuite
    ? modalSuite.photos[modalPhotoIdx] ?? modalSuite.photos[0]
    : null;

  // Pop-up montado via Portal em document.body para centralização perfeita na viewport
  const suiteModal =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {modalSuite && modalCurrentPhoto && (
              <motion.div
                key="suite-editorial-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="suite-modal-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                onClick={closeSuiteModal}
                className={styles.modalBackdrop}
              >
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 12, scale: 0.985 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 8, scale: 0.99 }
                  }
                  transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
                  onClick={(e) => e.stopPropagation()}
                  className={styles.modalSheet}
                >
                  <div
                    aria-hidden="true"
                    className={styles.modalGrain}
                    style={{ backgroundImage: `url(${paperGrain})` }}
                  />

                  <button
                    type="button"
                    onClick={closeSuiteModal}
                    aria-label="Fechar detalhes da acomodação"
                    className={styles.modalCloseBtn}
                  >
                    <X className="w-4 h-4" strokeWidth={1.5} />
                  </button>

                  <div className={styles.modalGrid}>
                    {/* Galeria minimalista da suíte (foto pura + miniaturas abaixo) */}
                    <div className={styles.modalGalleryPane}>
                      <div className={styles.modalMainViewport}>
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.div
                            key={modalCurrentPhoto.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                            className="w-full h-full"
                          >
                            <ResponsiveImage
                              picture={SUITE_PICTURES[modalCurrentPhoto.key]}
                              alt={modalCurrentPhoto.alt}
                              sizes="(max-width: 1024px) 92vw, 52vw"
                              className="block w-full h-full"
                              imgClassName={
                                modalCurrentPhoto.orientation === 'portrait'
                                  ? styles.modalPhotoImgPortrait
                                  : styles.modalPhotoImgLandscape
                              }
                            />
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      <div className={styles.modalCaptionRow}>
                        <p className={styles.modalCaptionText}>
                          {modalCurrentPhoto.caption}
                        </p>

                        <div className={styles.modalCounterGroup}>
                          <button
                            type="button"
                            onClick={() =>
                              setModalPhotoIdx(
                                (prev) =>
                                  (prev - 1 + modalSuite.photos.length) %
                                  modalSuite.photos.length,
                              )
                            }
                            aria-label="Foto anterior"
                            className={styles.modalStepBtn}
                          >
                            <ChevronLeft className="w-3.5 h-3.5" strokeWidth={1.6} />
                          </button>
                          <span className={styles.modalCaptionCount}>
                            0{modalPhotoIdx + 1} / 0{modalSuite.photos.length}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setModalPhotoIdx(
                                (prev) => (prev + 1) % modalSuite.photos.length,
                              )
                            }
                            aria-label="Próxima foto"
                            className={styles.modalStepBtn}
                          >
                            <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                          </button>
                        </div>
                      </div>

                      <div
                        className={styles.modalThumbStrip}
                        role="tablist"
                        aria-label={`Miniaturas da ${modalSuite.name}`}
                      >
                        {modalSuite.photos.map((photo, idx) => {
                          const isCurrent = idx === modalPhotoIdx;
                          return (
                            <button
                              key={photo.id}
                              type="button"
                              role="tab"
                              aria-selected={isCurrent}
                              aria-label={`Ver ${photo.caption}`}
                              onClick={() => setModalPhotoIdx(idx)}
                              className={`${styles.modalThumbBtn} ${
                                isCurrent ? styles.modalThumbBtnActive : ''
                              }`}
                            >
                              <ResponsiveImage
                                picture={SUITE_PICTURES[photo.key]}
                                alt={photo.alt}
                                sizes="120px"
                                className="block w-full h-full"
                                imgClassName={styles.modalThumbImg}
                              />
                              {isCurrent && (
                                <motion.span
                                  layoutId="modalThumbActiveRing"
                                  aria-hidden="true"
                                  className={styles.modalThumbActiveRing}
                                  transition={{
                                    type: 'spring',
                                    stiffness: 360,
                                    damping: 32,
                                  }}
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Ficha minimalista e objetiva (sem ícones, sem linhas, sem excessos) */}
                    <div className={styles.modalDetailsPane}>
                      <div>
                        <p className={styles.modalEyebrow}>
                          {modalSuite.index} · {acomodacoes.eyebrow}
                        </p>
                        <h3 id="suite-modal-title" className={styles.modalTitle}>
                          {modalSuite.name}
                        </h3>
                        <p className={styles.modalDescription}>
                          {modalSuite.description}
                        </p>

                        <dl className={styles.modalSpecList}>
                          <div className={styles.modalSpecItem}>
                            <dt className={styles.modalSpecTerm}>Área</dt>
                            <dd className={styles.modalSpecDesc}>
                              {modalSuite.area}
                            </dd>
                          </div>

                          <div className={styles.modalSpecItem}>
                            <dt className={styles.modalSpecTerm}>Localização</dt>
                            <dd className={styles.modalSpecDesc}>
                              {modalSuite.locationNote}
                            </dd>
                          </div>

                          <div className={styles.modalSpecItem}>
                            <dt className={styles.modalSpecTerm}>Vista</dt>
                            <dd className={styles.modalSpecDesc}>
                              {modalSuite.viewNote}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className={styles.modalActions}>
                        <a
                          href={OMNIBEES_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cta={`reserve-${modalSuite.id}`}
                          className={styles.modalReserveBtn}
                        >
                          {acomodacoes.reserveLabel}
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )
      : null;

  return (
    <section
      ref={sectionRef}
      id="acomodacoes"
      aria-labelledby="heading-acomodacoes"
      className={styles.section}
    >
      {/* Fundo contínuo em papel artesanal + sombras botânicas com fade suave nas extremidades */}
      <div aria-hidden="true" className={styles.paperBackdrop}>
        <div className={styles.paperNoise} />
        <div
          className={styles.paperGrain}
          style={{ backgroundImage: `url(${paperGrain})` }}
        />

        <div className={styles.botanicalAtmosphere}>
          <div className={styles.warmSunWash} />

          <div data-ac-palm-left className={styles.palmShadowTopLeft}>
            <PalmShadowSvg className="w-full h-auto" />
          </div>

          <div data-ac-palm-right className={styles.palmShadowRight}>
            <PalmShadowSvg className="w-full h-auto -scale-x-100" />
          </div>

          <div data-ac-forest-wash className={styles.forestWatercolor}>
            <ForestWatercolorSvg className="w-full h-auto" />
          </div>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.mainGrid}>
          {/* Coluna Esquerda: Eyebrow + Título Editorial + Subtítulo + CTA */}
          <div className={styles.leftColumn}>
            <div className={styles.leftHeaderBlock}>
              <p data-ac-eyebrow className={styles.eyebrow}>
                {acomodacoes.sectionIndex} — {acomodacoes.eyebrow}
              </p>

              <h2 id="heading-acomodacoes" className={styles.headline}>
                <span className={styles.lineMask}>
                  <span data-ac-line className={styles.lineInner}>
                    Seu{' '}
                    <span className={styles.headlineMutedWord}>refúgio</span>
                  </span>
                </span>
                <span className={styles.lineMask}>
                  <span
                    data-ac-line
                    className={`${styles.lineInner} ${styles.headlineItalic}`}
                  >
                    {acomodacoes.titleLine2}
                  </span>
                </span>
              </h2>

              <p data-ac-left-copy className={styles.leadBody}>
                {acomodacoes.body}
              </p>

              <div data-ac-left-copy>
                <motion.div
                  initial="rest"
                  whileHover="hover"
                  whileTap={{ scale: 0.985 }}
                  className="inline-block"
                >
                  <Link to={acomodacoes.ctaTo} className={styles.editorialCta}>
                    <span>{acomodacoes.ctaLabel}</span>
                    <span aria-hidden="true" className={styles.ctaArrowPortal}>
                      <motion.span
                        variants={{
                          rest: { x: 0, opacity: 1 },
                          hover: { x: 16, opacity: 0 },
                        }}
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="inline-flex"
                      >
                        <ArrowRight className="w-4 h-4" strokeWidth={1.3} />
                      </motion.span>
                      <motion.span
                        variants={{
                          rest: { x: -16, opacity: 0 },
                          hover: { x: 0, opacity: 1 },
                        }}
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="absolute inline-flex"
                      >
                        <ArrowRight className="w-4 h-4" strokeWidth={1.3} />
                      </motion.span>
                    </span>
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Suíte Deluxe + Suíte Master com respiro limpo */}
          <div className={styles.suitesStack}>
            {suites.map((suite) => (
              <div key={suite.id} className={styles.suiteRowWrap}>
                <SuiteEditorialRow
                  suite={suite}
                  onOpenModal={(photoIdx) => openSuiteModal(suite.id, photoIdx)}
                  prefersReducedMotion={prefersReducedMotion}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {suiteModal}
    </section>
  );
}
