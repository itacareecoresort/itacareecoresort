import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import gastronomiaPicture from '../../assets/images/gastronomia-camarao.webp?format=webp&w=480;768;1280;1920&as=picture';
import leafWatermark from '../../assets/graphics/leaf-watermark.svg';
import { HOME_CONTENT } from '../../data/home';
import { EditorialLink } from '../ui/EditorialLink';
import { ResponsiveImage } from '../ui/ResponsiveImage';
import { TornEdgeDivider } from '../ui/TornEdgeDivider';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Gastronomia() {
  const { gastronomia } = HOME_CONTENT;
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.8,
  });

  const photoY = useTransform(smoothScroll, [0, 1], ['-5%', '5%']);
  const leafY = useTransform(smoothScroll, [0, 1], ['10%', '-10%']);
  const leafRotate = useTransform(smoothScroll, [0, 1], [-3, 2.5]);

  return (
    <section
      ref={sectionRef}
      id="gastronomia"
      aria-labelledby="heading-gastronomia"
      className="relative z-20 bg-forest text-cream overflow-hidden"
    >
      {/* Transição orgânica em papel rasgado conectando Experiências (#F3ECE1) -> Gastronomia (#1C2B20) */}
      <TornEdgeDivider
        fill="#F3ECE1"
        underlayFill="#E6DAC7"
        flip
        className="absolute top-0 inset-x-0 z-30 -mt-px"
      />

      <div className="relative grid grid-cols-1 lg:grid-cols-12 pt-8 sm:pt-10 lg:pt-0">
        {/* Coluna Esquerda: Fotografia gastronômica full-bleed com parallax orgânico */}
        <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[440px] lg:min-h-[620px] overflow-hidden">
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { clipPath: 'inset(6% 0% 0% 0%)', opacity: 0.85 }
            }
            whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.15, ease: EASE }}
            className="absolute inset-0"
          >
            <motion.div
              style={prefersReducedMotion ? undefined : { y: photoY }}
              className="absolute inset-x-0 -top-[6%] -bottom-[6%] will-change-transform"
            >
              <ResponsiveImage
                picture={gastronomiaPicture}
                alt={gastronomia.imageAlt}
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="block w-full h-full"
                imgClassName="w-full h-full object-cover object-center"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Coluna Direita: Bloco Verde Floresta + Line-art Botânico em movimento suave */}
        <div className="lg:col-span-5 relative overflow-hidden bg-gradient-to-b from-forest via-forest to-forest-deep flex items-center px-6 sm:px-10 lg:px-14 xl:px-20 py-16 sm:py-20 lg:py-24">
          <motion.img
            src={leafWatermark}
            alt=""
            width={400}
            height={400}
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            style={
              prefersReducedMotion
                ? undefined
                : { y: leafY, rotate: leafRotate }
            }
            className="pointer-events-none select-none absolute -top-6 -right-8 w-64 sm:w-80 lg:w-96 h-auto opacity-12 brightness-0 invert will-change-transform"
          />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="relative z-10 max-w-md"
          >
            <p className="eyebrow-label text-sage-muted mb-4">
              05 — {gastronomia.eyebrow}
            </p>

            <h2
              id="heading-gastronomia"
              className="heading-section text-cream mb-6"
            >
              {gastronomia.title}
            </h2>

            <p className="font-sans text-[14.5px] md:text-[15.5px] leading-[1.74] text-cream/82 mb-9">
              {gastronomia.body}
            </p>

            <EditorialLink to={gastronomia.ctaTo} tone="light">
              {gastronomia.ctaLabel}
            </EditorialLink>
          </motion.div>
        </div>
      </div>

      {/* Dissolução suave na base conectando Gastronomia (#1C2B20) diretamente ao Footer (#152219) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-forest-deep/90 z-10"
      />
    </section>
  );
}
