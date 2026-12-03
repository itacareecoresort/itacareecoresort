import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';

interface EditorialLinkProps {
  to: string;
  children: React.ReactNode;
  tone?: 'dark' | 'light';
  className?: string;
}

const MotionLink = motion.create(Link);
const EASE = [0.22, 1, 0.36, 1] as const;

export function EditorialLink({
  to,
  children,
  tone = 'dark',
  className = '',
}: EditorialLinkProps) {
  const toneStyles =
    tone === 'light'
      ? 'text-cream hover:text-[#edd095]'
      : 'text-ink hover:text-cocoa';

  return (
    <MotionLink
      to={to}
      initial="rest"
      whileHover="hover"
      whileTap={{ scale: 0.985 }}
      className={`group inline-flex items-center gap-3 py-1 font-sans text-[14px] md:text-[14.5px] font-medium tracking-[0.02em] transition-colors duration-300 ${toneStyles} ${className}`}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="relative inline-flex w-4 h-4 overflow-hidden items-center justify-center"
      >
        <motion.span
          variants={{
            rest: { x: 0, opacity: 1 },
            hover: { x: 16, opacity: 0 },
          }}
          transition={{ duration: 0.3, ease: EASE }}
          className="inline-flex"
        >
          <ArrowRight className="w-4 h-4" strokeWidth={1.45} />
        </motion.span>
        <motion.span
          variants={{
            rest: { x: -16, opacity: 0 },
            hover: { x: 0, opacity: 1 },
          }}
          transition={{ duration: 0.3, ease: EASE }}
          className="absolute inline-flex"
        >
          <ArrowRight className="w-4 h-4" strokeWidth={1.45} />
        </motion.span>
      </span>
    </MotionLink>
  );
}
