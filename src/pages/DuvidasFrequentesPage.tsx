import { useCallback, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ChevronRight } from 'lucide-react';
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
import faqResortPicture from '../assets/images/duvidas-resort-aerea.webp?format=webp&w=480;768;1280;1920&as=picture';
import paperGrain from '../assets/graphics/paper-grain.webp';
import { FAQ_PAGE_DATA, type FaqItem } from '../data/home';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { SeoSchema } from '../components/ui/SeoSchema';
import { TornEdgeDivider } from '../components/ui/TornEdgeDivider';
import styles from './DuvidasFrequentesPage.module.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

function faqItemToPlainText(item: FaqItem): string {
  const parts: string[] = [];
  if (item.paragraphs) {
    parts.push(...item.paragraphs);
  }
  if (item.list) {
    parts.push(...item.list.map((entry, idx) => `${idx + 1}. ${entry}`));
  }
  return parts.join(' ');
}

export default function DuvidasFrequentesPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const photoWrapRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [openId, setOpenId] = useState<string | null>(
    FAQ_PAGE_DATA.items[0]?.id ?? null,
  );

  // Parallax orgânico suave na fotografia principal IMG_3702.JPG
  const { scrollYProgress: photoProgress } = useScroll({
    target: photoWrapRef,
    offset: ['start end', 'end start'],
  });
  const smoothPhotoProgress = useSpring(photoProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.8,
  });
  const photoY = useTransform(smoothPhotoProgress, [0, 1], ['-6%', '6%']);

  // Parallax orgânico no banner atmosférico inferior
  const { scrollYProgress: bannerProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });
  const smoothBanner = useSpring(bannerProgress, {
    stiffness: 85,
    damping: 28,
    mass: 0.85,
  });
  const bannerBgY = useTransform(smoothBanner, [0, 1], ['-6%', '6%']);
  const bannerBgScale = useTransform(smoothBanner, [0, 1], [1.07, 1.0]);

  // Reflexo solar reativo ao ponteiro sobre a fotografia aérea
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(44);
  const smoothX = useSpring(pointerX, { stiffness: 140, damping: 26, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 140, damping: 26, mass: 0.6 });
  const sunbeamBg = useMotionTemplate`radial-gradient(460px circle at ${smoothX}% ${smoothY}%, rgba(255, 245, 220, 0.34) 0%, rgba(232, 199, 136, 0.1) 42%, rgba(255, 245, 220, 0) 72%)`;

  const handlePhotoMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || !photoWrapRef.current) return;
      const rect = photoWrapRef.current.getBoundingClientRect();
      pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
      pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
    },
    [pointerX, pointerY, prefersReducedMotion],
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-faq-line]', {
          yPercent: 118,
          rotateZ: 1.0,
          duration: 1.1,
          stagger: 0.12,
          ease: 'power4.out',
          clearProps: 'transform',
        });

        gsap.from('[data-faq-intro]', {
          y: 18,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          delay: 0.18,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.fromTo(
          '[data-faq-photo-reveal]',
          { clipPath: 'inset(8% 0% 0% 0% round 14px)', opacity: 0.85 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 14px)',
            opacity: 1,
            duration: 1.2,
            delay: 0.15,
            ease: 'power3.out',
            clearProps: 'clipPath,opacity',
          },
        );

        gsap.from('[data-faq-item]', {
          y: 18,
          opacity: 0,
          duration: 0.78,
          stagger: 0.055,
          delay: 0.2,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      });

      return () => mm.revert();
    },
    { scope: pageRef },
  );

  // Dados estruturados FAQPage para SEO e motores generativos
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_PAGE_DATA.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faqItemToPlainText(item),
      },
    })),
  };

  return (
    <div ref={pageRef} className={styles.page}>
      <SeoSchema
        title={FAQ_PAGE_DATA.metaTitle}
        description={FAQ_PAGE_DATA.metaDescription}
        path={`/${FAQ_PAGE_DATA.slug}`}
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: FAQ_PAGE_DATA.navLabel, path: `/${FAQ_PAGE_DATA.slug}` },
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Coroa botânica superior para leitura impecável da navbar transparente */}
      <div className={styles.navCrown}>
        <div aria-hidden="true" className={styles.navCrownGlow} />
        <div className={styles.navCrownInner}>
          <nav aria-label="Trilha de navegação" className={styles.breadcrumb}>
            <Link to="/" className={styles.breadcrumbLink}>
              Início
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
            <span aria-current="page" className={styles.breadcrumbCurrent}>
              {FAQ_PAGE_DATA.navLabel}
            </span>
          </nav>
        </div>

        <TornEdgeDivider
          fill="#F3ECE1"
          underlayFill="#E6DAC7"
          className="absolute bottom-0 inset-x-0 z-10 -mb-px"
        />
      </div>

      {/* Seção Principal de FAQ inspirada na referência: Foto aérea IMG_3702 + Acordeão minimalista */}
      <section aria-labelledby="heading-faq" className={styles.faqSection}>
        <div aria-hidden="true" className={styles.paperBackdrop}>
          <div className={styles.paperNoise} />
          <div
            className={styles.paperGrain}
            style={{ backgroundImage: `url(${paperGrain})` }}
          />
        </div>

        <div className={styles.container}>
          <header className={styles.faqHeader}>
            <div>
              <p data-faq-intro className={styles.faqEyebrow}>
                {FAQ_PAGE_DATA.eyebrow}
              </p>
              <h1 id="heading-faq" className={styles.faqHeadline}>
                <span className={styles.lineMask}>
                  <span data-faq-line className={styles.lineInner}>
                    {FAQ_PAGE_DATA.titleLine1}
                  </span>
                </span>
                <span className={styles.lineMask}>
                  <span
                    data-faq-line
                    className={`${styles.lineInner} ${styles.headlineItalic}`}
                  >
                    {FAQ_PAGE_DATA.titleLine2}
                  </span>
                </span>
              </h1>
            </div>

            <p data-faq-intro className={styles.faqHeaderAside}>
              {FAQ_PAGE_DATA.lead}
            </p>
          </header>

          <div className={styles.faqSplitGrid}>
            {/* Coluna Esquerda: Foto principal IMG_3702.JPG + citação editorial em itálico */}
            <div className={styles.leftVisualColumn}>
              <div
                ref={photoWrapRef}
                onPointerMove={handlePhotoMove}
                data-faq-photo-reveal
                className={styles.featuredPhotoFrame}
              >
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: photoY }}
                  className={styles.featuredPhotoParallax}
                >
                  <ResponsiveImage
                    picture={faqResortPicture}
                    alt={FAQ_PAGE_DATA.imageAlt}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    priority
                    className="block w-full h-full"
                    imgClassName={styles.featuredPhotoImg}
                  />
                </motion.div>

                {!prefersReducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    className={styles.sunbeamVeil}
                    style={{ backgroundImage: sunbeamBg }}
                  />
                )}
              </div>

              <blockquote data-faq-intro className={styles.pullQuote}>
                {FAQ_PAGE_DATA.quote}
              </blockquote>
            </div>

            {/* Coluna Direita: Acordeão minimalista com seta circular giratória */}
            <div className={styles.accordionList}>
              {FAQ_PAGE_DATA.items.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    data-faq-item
                    className={`${styles.accordionItem} ${
                      isOpen ? styles.accordionItemOpen : ''
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() =>
                        setOpenId((prev) => (prev === item.id ? null : item.id))
                      }
                      className={styles.accordionTrigger}
                    >
                      <span className={styles.accordionQuestion}>
                        {item.question}
                      </span>

                      <motion.span
                        aria-hidden="true"
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{
                          type: 'spring',
                          stiffness: 340,
                          damping: 26,
                        }}
                        className={styles.accordionArrowCircle}
                      >
                        <ArrowDown className="w-4 h-4" strokeWidth={1.35} />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key={`panel-${item.id}`}
                          id={`faq-panel-${item.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            height: { duration: 0.42, ease: EDITORIAL_EASE },
                            opacity: { duration: 0.28, ease: EDITORIAL_EASE },
                          }}
                          className={styles.accordionContentWrap}
                        >
                          <div className={styles.accordionBody}>
                            {item.paragraphs?.map((paragraph, idx) => (
                              <p
                                key={`${item.id}-p-${idx}`}
                                className={styles.accordionAnswer}
                              >
                                {paragraph}
                              </p>
                            ))}

                            {item.list && (
                              <ol className={styles.accordionOrderedList}>
                                {item.list.map((rule, idx) => (
                                  <li
                                    key={`${item.id}-li-${idx}`}
                                    className={styles.accordionOrderedItem}
                                  >
                                    {rule}
                                  </li>
                                ))}
                              </ol>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Banner Atmosférico Inferior com transição orgânica limpa e pequeno título centralizado */}
      <section
        ref={bannerRef}
        aria-labelledby="heading-faq-closing"
        className={styles.closingBannerSection}
      >
        <TornEdgeDivider
          fill="#F3ECE1"
          underlayFill="#E6DAC7"
          flip
          className="absolute top-0 inset-x-0 z-20 -mt-px"
        />

        <motion.div
          aria-hidden="true"
          style={
            prefersReducedMotion
              ? undefined
              : { y: bannerBgY, scale: bannerBgScale }
          }
          className={styles.closingBgWrap}
        >
          <ResponsiveImage
            picture={faqResortPicture}
            alt=""
            sizes="100vw"
            className="block w-full h-full"
            imgClassName={styles.closingBgImg}
          />
        </motion.div>

        <div aria-hidden="true" className={styles.closingScrim} />

        <div className={styles.closingContent}>
          <motion.h2
            id="heading-faq-closing"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
            className={styles.closingTitle}
          >
            {FAQ_PAGE_DATA.closingBannerTitle}{' '}
            <em className={styles.closingTitleItalic}>
              {FAQ_PAGE_DATA.closingBannerItalic}
            </em>
          </motion.h2>
        </div>
      </section>
    </div>
  );
}
