import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BrandLogo } from './BrandLogo';

const PRELOADER_EASE = [0.22, 1, 0.36, 1] as const;

export function BrandPreloader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let exited = false;
    const finish = () => {
      if (exited) return;
      exited = true;
      setVisible(false);
    };

    // Tempo elegante e breve para a marca respirar sem atrasar a navegação
    const minTimer = window.setTimeout(finish, 1150);

    return () => {
      window.clearTimeout(minTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [prefersReducedMotion]);

  // Libera rolagem imediatamente assim que o preloader sai
  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = '';
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="brand-preloader"
          role="status"
          aria-live="polite"
          aria-label="Carregando Itacaré Eco Resort"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.68, ease: PRELOADER_EASE },
          }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#152219] px-6 select-none overflow-hidden"
        >
          {/* Halo solar suave centralizado */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1.08 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 1.15, ease: PRELOADER_EASE }}
            className="pointer-events-none absolute w-[26rem] h-[26rem] sm:w-[34rem] sm:h-[34rem] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(153, 124, 67, 0.16) 0%, rgba(153, 124, 67, 0.04) 48%, transparent 72%)',
            }}
          />

          {/* Marca oficial carregando ao centro */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.04, y: -12 }}
            transition={{ duration: 0.72, ease: PRELOADER_EASE }}
            className="relative z-10 flex flex-col items-center gap-7"
          >
            <BrandLogo
              tone="gold"
              className="h-28 sm:h-36 md:h-40 w-auto drop-shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
            />

            {/* Indicador minimalista de carregamento dourado */}
            <div
              aria-hidden="true"
              className="relative h-[2px] w-28 sm:w-36 overflow-hidden rounded-full bg-[#F6F1E9]/14"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.98, ease: PRELOADER_EASE }}
                className="block h-full w-full origin-left rounded-full bg-gradient-to-r from-[#997C43] via-[#E5C17B] to-[#F5DCAA]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
