import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowRight, ChevronRight } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { Link } from 'react-router';
import paperGrain from '../assets/graphics/paper-grain.webp';
import {
  EXPERIENCE_SPACES,
  type ExperienceSpace,
} from '../data/experiencias';
import { AmbientCanopyLayer } from '../components/ui/AmbientCanopyLayer';
import { SeoSchema } from '../components/ui/SeoSchema';
import { TornEdgeDivider } from '../components/ui/TornEdgeDivider';
import styles from './ExperienciasPage.module.css';

gsap.registerPlugin(useGSAP);

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface SpaceIndexCardProps {
  space: ExperienceSpace;
  index: number;
  prefersReducedMotion: boolean | null;
}

function SpaceIndexCard({
  space,
  index,
  prefersReducedMotion,
}: SpaceIndexCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const coverPhoto = space.photos[space.coverIndex] ?? space.photos[0];

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    mass: 0.85,
  });

  const isOdd = index % 2 === 1;
  const cardDriftY = useTransform(
    smoothProgress,
    [0, 1],
    isOdd ? [22, -22] : [-12, 12],
  );
  const imgParallaxY = useTransform(smoothProgress, [0, 1], ['-4%', '4%']);

  return (
    <motion.div
      ref={cardRef}
      style={prefersReducedMotion ? undefined : { y: cardDriftY }}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
      className={styles.cardWrap}
    >
      <Link to={`/experiencias/${space.slug}`} className={`group ${styles.cardLink}`}>
        <div className={styles.cardBezel}>
          <div className={styles.cardViewport}>
            <motion.div
              style={prefersReducedMotion ? undefined : { y: imgParallaxY }}
              className={styles.cardParallax}
            >
              <img
                src={coverPhoto.src}
                alt={coverPhoto.alt}
                width={coverPhoto.width}
                height={coverPhoto.height}
                loading={index < 2 ? 'eager' : 'lazy'}
                decoding="async"
                className={styles.cardImg}
              />
            </motion.div>
          </div>
        </div>

        <div className={styles.cardMeta}>
          <div className={styles.cardTitleRow}>
            <h2 className={styles.cardTitle}>{space.title}</h2>
            <ArrowRight
              className="w-4 h-4 text-[#7c674e] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:text-cocoa shrink-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>
          <p className={styles.cardDesc}>{space.description}</p>
        </div>
      </Link>
    </motion.div>
  );
}

export default function ExperienciasPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-exps-title]', {
          yPercent: 112,
          rotateZ: 0.8,
          duration: 1.08,
          ease: 'power4.out',
          clearProps: 'transform',
        });

        gsap.from('[data-exps-lead]', {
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
    { scope: pageRef },
  );

  return (
    <div ref={pageRef} className={styles.page}>
      <SeoSchema
        title="Experiências e Lazer | Itacaré Eco Resort, Bahia"
        description="Conheça os espaços de lazer e bem-estar do Itacaré Eco Resort: piscina de água natural, spa, academia, deck para caiaque e stand up paddle, brinquedoteca, playground, copa baby, salão de jogos, salão azul e recepção."
        path="/experiencias"
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: 'Experiências', path: '/experiencias' },
        ]}
      />

      <div className={styles.navCrown}>
        <div aria-hidden="true" className={styles.navCrownGlow} />
        <div className={styles.navCrownInner}>
          <nav aria-label="Trilha de navegação" className={styles.breadcrumb}>
            <Link to="/" className={styles.breadcrumbLink}>
              Início
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-55" aria-hidden="true" />
            <span aria-current="page" className={styles.breadcrumbCurrent}>
              Experiências
            </span>
          </nav>
        </div>

        <TornEdgeDivider
          fill="#F3ECE1"
          underlayFill="#E6DAC7"
          className="absolute bottom-0 inset-x-0 z-10 -mb-px"
        />
      </div>

      <div className={styles.paperStage}>
        <AmbientCanopyLayer />

        <div aria-hidden="true" className={styles.paperBackdrop}>
          <div className={styles.paperNoise} />
          <div
            className={styles.paperGrain}
            style={{ backgroundImage: `url(${paperGrain})` }}
          />
        </div>

        <div className={styles.container}>
          <header className={styles.header}>
            <h1 className={styles.headline}>
              <span className={styles.lineMask}>
                <span data-exps-title className={styles.lineInner}>
                  Experiências
                </span>
              </span>
            </h1>

            <p data-exps-lead className={styles.lead}>
              Espaços de lazer, bem-estar e convivência distribuídos em meio à
              Mata Atlântica para você aproveitar cada hora no seu ritmo.
            </p>
          </header>

          <section
            aria-label="Espaços e experiências do resort"
            className={styles.grid}
          >
            {EXPERIENCE_SPACES.map((space, idx) => (
              <SpaceIndexCard
                key={space.slug}
                space={space}
                index={idx}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </section>
        </div>
      </div>

      <div className={styles.footerTransitionBand}>
        <TornEdgeDivider
          fill="#F3ECE1"
          underlayFill="#E6DAC7"
          flip
          className="w-full -mt-px"
        />
      </div>
    </div>
  );
}
