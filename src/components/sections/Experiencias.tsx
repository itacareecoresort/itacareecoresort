import { useCallback, useEffect, useRef, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { Link } from 'react-router';
import expPraia from '../../assets/images/exp-praia.webp?format=webp&w=400;640;900&as=picture';
import expCachoeira from '../../assets/images/exp-cachoeira.webp?format=webp&w=400;640;900&as=picture';
import expSurf from '../../assets/images/exp-surf.webp?format=webp&w=400;640;900&as=picture';
import paperGrain from '../../assets/graphics/paper-grain.webp';
import { HOME_CONTENT, type ExperienceItem } from '../../data/home';
import type { ImagetoolsPicture } from '../../types/media';
import { EditorialLink } from '../ui/EditorialLink';
import { ResponsiveImage } from '../ui/ResponsiveImage';

const EXPERIENCE_PICTURES: Record<ExperienceItem['imageKey'], ImagetoolsPicture> = {
  praia: expPraia,
  cachoeira: expCachoeira,
  surf: expSurf,
};

const EASE = [0.22, 1, 0.36, 1] as const;

function ExperienceCard({
  card,
  mobile = false,
}: {
  card: ExperienceItem;
  mobile?: boolean;
}) {
  return (
    <Link
      to="/experiencias"
      className="group relative block aspect-[2/3] rounded-[12px] overflow-hidden bg-forest-deep/10 shadow-[0_22px_44px_-26px_rgba(35,32,28,0.34)] transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hover:-translate-y-1.5 lg:hover:shadow-[0_30px_56px_-22px_rgba(21,34,25,0.42)]"
    >
      <ResponsiveImage
        picture={EXPERIENCE_PICTURES[card.imageKey]}
        alt={card.alt}
        sizes={mobile ? '78vw' : '(max-width: 1280px) 28vw, 340px'}
        className="block w-full h-full"
        imgClassName="w-full h-full object-cover will-change-transform transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
      />

      {/* Gradiente sutil de leitura */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 via-black/28 to-transparent transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobile ? 'opacity-95' : 'opacity-65 group-hover:opacity-100'
        }`}
      />

      {/* Legenda editorial discreta */}
      <div
        className={`absolute inset-x-0 bottom-0 p-5 sm:p-6 text-cream transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobile
            ? 'translate-y-0 opacity-100'
            : 'translate-y-1 opacity-92 group-hover:translate-y-0 group-hover:opacity-100'
        }`}
      >
        <h3 className="font-serif text-[1.35rem] sm:text-[1.45rem] leading-tight text-cream">
          {card.title}
        </h3>
        <div
          className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobile
              ? 'grid-rows-[1fr] opacity-90'
              : 'grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-95'
          }`}
        >
          <div className="overflow-hidden">
            <p className="font-sans text-[12.5px] text-cream/88 pt-1.5 leading-snug">
              {card.subtitle}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function Experiencias() {
  const { experiencias } = HOME_CONTENT;
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Flutuação orgânica alternada entre cards pares/ímpares sincronizada ao scroll
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.8,
  });
  const oddColumnY = useTransform(smoothScroll, [0, 1], [18, -18]);
  const evenColumnY = useTransform(smoothScroll, [0, 1], [-14, 16]);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: false,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const syncCarouselState = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    syncCarouselState();
    emblaApi.on('select', syncCarouselState);
    emblaApi.on('reInit', syncCarouselState);
    return () => {
      emblaApi.off('select', syncCarouselState);
      emblaApi.off('reInit', syncCarouselState);
    };
  }, [emblaApi, syncCarouselState]);

  return (
    <section
      ref={sectionRef}
      id="experiencias"
      aria-labelledby="heading-experiencias"
      className="paper-texture relative z-10 pt-6 pb-24 sm:pt-10 sm:pb-28 lg:pt-12 lg:pb-36 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-grain-overlay opacity-75"
        style={{ backgroundImage: `url(${paperGrain})` }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-10">
          {/* Coluna Esquerda */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="lg:col-span-3"
          >
            <p className="eyebrow-label text-ochre mb-4">
              04 — {experiencias.eyebrow}
            </p>

            <h2
              id="heading-experiencias"
              className="heading-section text-ink mb-5"
            >
              {experiencias.title}
            </h2>

            <p className="font-sans text-[14.5px] md:text-[15px] leading-[1.74] text-ink-muted mb-8">
              {experiencias.body}
            </p>

            <EditorialLink to={experiencias.ctaTo}>
              {experiencias.ctaLabel}
            </EditorialLink>
          </motion.div>

          {/* Coluna Direita: Grid 3 colunas com onda orgânica no Desktop + Embla Carousel no Mobile/Tablet */}
          <div className="lg:col-span-9">
            {/* Desktop Grid */}
            <div className="hidden lg:grid lg:grid-cols-3 gap-5 xl:gap-6">
              {experiencias.cards.map((card, idx) => (
                <motion.div
                  key={card.id}
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { y: idx % 2 === 0 ? oddColumnY : evenColumnY }
                  }
                >
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.88,
                      delay: idx * 0.1,
                      ease: EASE,
                    }}
                  >
                    <ExperienceCard card={card} />
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Mobile/Tablet Embla Carousel */}
            <div className="lg:hidden">
              <div
                ref={emblaRef}
                className="overflow-hidden -mx-1 px-1"
                aria-roledescription="carousel"
                aria-label="Experiências do Itacaré Eco Resort"
              >
                <div className="flex gap-3.5">
                  {experiencias.cards.map((card) => (
                    <div
                      key={card.id}
                      className="min-w-0 flex-[0_0_78%] sm:flex-[0_0_46%] md:flex-[0_0_38%]"
                    >
                      <ExperienceCard card={card} mobile />
                    </div>
                  ))}
                </div>
              </div>

              {/* Controles e indicadores Embla com área de toque mínima de 44px */}
              <div className="mt-4 flex items-center justify-between">
                <div
                  className="flex items-center gap-0.5"
                  role="tablist"
                  aria-label="Selecionar experiência"
                >
                  {experiencias.cards.map((card, index) => (
                    <button
                      key={card.id}
                      type="button"
                      role="tab"
                      aria-selected={selectedIndex === index}
                      aria-label={`Ver ${card.title}`}
                      onClick={() => emblaApi?.scrollTo(index)}
                      className="inline-flex items-center justify-center min-w-[28px] min-h-[44px] px-1 cursor-pointer"
                    >
                      <span
                        className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                          selectedIndex === index
                            ? 'w-7 bg-cocoa'
                            : 'w-2 bg-ochre/35 hover:bg-ochre/60'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => emblaApi?.scrollPrev()}
                    disabled={!canPrev}
                    aria-label="Experiência anterior"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-ochre/35 text-ink disabled:opacity-35 hover:border-cocoa hover:text-cocoa transition-colors cursor-pointer disabled:cursor-default"
                  >
                    <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() => emblaApi?.scrollNext()}
                    disabled={!canNext}
                    aria-label="Próxima experiência"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-ochre/35 text-ink disabled:opacity-35 hover:border-cocoa hover:text-cocoa transition-colors cursor-pointer disabled:cursor-default"
                  >
                    <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
