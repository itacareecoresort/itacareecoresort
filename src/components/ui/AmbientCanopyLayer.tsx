import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

/**
 * Camada atmosférica contínua que atravessa as seções em papel artesanal da Home
 * (Nossa História -> Localização -> Acomodações -> Experiências),
 * criando luz solar filtrada e brisa orgânica contínua sincronizada ao scroll (Motion springs).
 */
export function AmbientCanopyLayer() {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 26,
    mass: 0.9,
  });

  const glowTopY = useTransform(smoothProgress, [0, 1], ['-6%', '18%']);
  const glowMidX = useTransform(smoothProgress, [0, 1], ['-4%', '8%']);
  const glowMidY = useTransform(smoothProgress, [0, 1], ['8%', '-12%']);
  const canopyDriftY = useTransform(smoothProgress, [0, 1], ['4%', '-10%']);
  const canopyRotate = useTransform(smoothProgress, [0, 1], [-2.2, 2.2]);

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[18] overflow-hidden"
    >
      {/* Brisa luminosa dourada que acompanha a descida do leitor entre as seções */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: glowTopY }}
        className="absolute top-[16%] -left-[8%] w-[48vw] max-w-[44rem] h-[44rem] rounded-full opacity-55"
        aria-hidden="true"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(220, 198, 162, 0.24) 0%, rgba(220, 198, 162, 0.06) 46%, transparent 72%)',
          }}
        />
      </motion.div>

      <motion.div
        style={prefersReducedMotion ? undefined : { x: glowMidX, y: glowMidY }}
        className="absolute top-[48%] -right-[10%] w-[52vw] max-w-[46rem] h-[46rem] rounded-full opacity-50"
        aria-hidden="true"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(164, 178, 146, 0.16) 0%, rgba(216, 194, 158, 0.08) 44%, transparent 72%)',
          }}
        />
      </motion.div>

      {/* Sombra sutil de folhagem atravessando a passagem Localização -> Acomodações */}
      <motion.svg
        viewBox="0 0 420 340"
        fill="currentColor"
        style={
          prefersReducedMotion
            ? undefined
            : { y: canopyDriftY, rotate: canopyRotate }
        }
        className="hidden lg:block absolute top-[36%] -left-16 w-[26rem] text-[#283622]/[0.055] blur-[3px] mix-blend-multiply"
      >
        <path d="M-20 -10 C75 45, 165 110, 295 215 C220 148, 128 88, -20 -10 Z" />
        <path d="M40 28 C120 10, 215 15, 315 58 C220 36, 130 34, 40 28 Z" />
        <path d="M72 52 C160 52, 260 72, 368 128 C264 88, 170 72, 72 52 Z" />
        <path d="M110 82 C195 96, 290 132, 392 204 C290 152, 200 116, 110 82 Z" />
        <path d="M58 64 C42 135, 38 205, 58 292 C58 208, 66 138, 58 64 Z" />
      </motion.svg>
    </div>
  );
}
