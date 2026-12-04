import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CONTACT_INFO } from '../../data/home';

const WHATSAPP_HREF =
  CONTACT_INFO.phones.find((p) => p.telHref === 'tel:+557332513366')
    ?.whatsappHref ?? 'https://wa.me/557332513366';

const SPRING_FLOAT = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 26,
  mass: 0.8,
};

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function WhatsAppFloat() {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.85, ease: EASE_EDITORIAL }}
      className="fixed z-40 right-[max(1.125rem,env(safe-area-inset-right))] bottom-[max(1.125rem,env(safe-area-inset-bottom))] sm:right-7 sm:bottom-7 flex items-center gap-2.5 pointer-events-none"
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 6 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
            className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-full font-sans text-[12px] font-medium tracking-[0.04em] text-cream bg-[#152219]/92 border border-[#EDD5A3]/30 backdrop-blur-md shadow-[0_12px_28px_-10px_rgba(8,14,9,0.65)] whitespace-nowrap"
          >
            Fale pelo WhatsApp
          </motion.span>
        )}
      </AnimatePresence>

      <motion.a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar pelo WhatsApp do Itacaré Eco Resort: (73) 3251-3366"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.05 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
        transition={SPRING_FLOAT}
        style={{
          background:
            'linear-gradient(145deg, rgba(28, 43, 32, 0.95) 0%, rgba(21, 34, 25, 0.98) 100%)',
        }}
        className="pointer-events-auto relative inline-flex items-center justify-center w-[52px] h-[52px] sm:w-14 sm:h-14 rounded-full border border-[#EDD5A3]/40 text-[#F2D9A2] hover:border-[#EDD5A3]/75 hover:text-[#F6F1E9] backdrop-blur-md shadow-[inset_0_1px_0_rgba(246,241,233,0.16),0_14px_32px_-8px_rgba(8,15,10,0.58)] transition-[border-color,color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-[#EDD5A3] focus-visible:outline-offset-3"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[3px] rounded-full border border-[#EDD5A3]/15"
        />
        <svg
          viewBox="0 0 24 24"
          className="relative z-10 w-[25px] h-[25px] sm:w-[26px] sm:h-[26px]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.031 2C6.51 2 2.02 6.486 2.02 12.002c0 1.766.462 3.49 1.34 5.008L2 22l5.127-1.343a9.98 9.98 0 0 0 4.904 1.281h.004c5.52 0 10.01-4.487 10.012-10.004A9.946 9.946 0 0 0 19.11 4.93 9.94 9.94 0 0 0 12.031 2Zm5.822 14.236c-.245.69-1.433 1.32-1.98 1.404-.506.077-1.147.11-1.852-.116-.427-.136-.974-.318-1.676-.622-2.948-1.275-4.873-4.252-5.02-4.448-.147-.196-1.198-1.594-1.198-3.04 0-1.447.758-2.158 1.028-2.453.27-.295.588-.368.784-.368.196 0 .392.002.564.01.18.01.423-.068.662.505.245.588.833 2.036.906 2.183.073.147.122.319.024.515-.098.196-.147.319-.294.49-.147.172-.309.384-.441.515-.147.147-.3.307-.129.601.172.295.763 1.258 1.638 2.038 1.125 1.003 2.074 1.314 2.369 1.461.294.147.466.123.638-.074.172-.196.736-.858.932-1.153.196-.294.392-.245.662-.147.27.098 1.716.81 2.01.957.294.147.49.22.564.343.074.123.074.712-.171 1.402Z" />
        </svg>
      </motion.a>
    </motion.div>
  );
}
