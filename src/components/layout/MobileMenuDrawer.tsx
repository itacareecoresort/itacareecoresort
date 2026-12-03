import { useEffect, useRef, useState } from 'react';
import { ChevronDown, MapPin, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLenis } from 'lenis/react';
import { Link, NavLink, useLocation } from 'react-router';
import { EXPERIENCE_SPACES } from '../../data/experiencias';
import { CONTACT_INFO, FOOTER_NAV_ITEMS } from '../../data/home';
import { BrandLogo } from '../ui/BrandLogo';
import { ReserveButton } from '../ui/ReserveButton';

interface MobileMenuDrawerProps {
  open: boolean;
  onClose: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function MobileMenuDrawer({ open, onClose }: MobileMenuDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const expItemRef = useRef<HTMLLIElement>(null);
  const lenis = useLenis();
  const { pathname } = useLocation();
  const [expOpen, setExpOpen] = useState(false);

  useEffect(() => {
    if (open && pathname.startsWith('/experiencias')) {
      setExpOpen(true);
    }
  }, [open, pathname]);

  useEffect(() => {
    if (!open || !expOpen) return;
    const timer = window.setTimeout(() => {
      const nav = navRef.current;
      const item = expItemRef.current;
      if (!nav || !item) return;
      const navRect = nav.getBoundingClientRect();
      const itemRect = item.getBoundingClientRect();
      const targetTop = nav.scrollTop + (itemRect.top - navRect.top) - 16;
      nav.scrollTo({
        top: Math.max(0, targetTop),
        behavior: 'smooth',
      });
    }, 220);
    return () => window.clearTimeout(timer);
  }, [open, expOpen]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lenis?.stop();

    const frame = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      lenis?.start();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose, lenis]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="fixed inset-0 z-[60] h-[100dvh] bg-forest-deep text-cream flex flex-col overflow-hidden pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]"
        >
          {/* Topo do Drawer fixo */}
          <div className="shrink-0 mx-5 sm:mx-10 flex items-center justify-between border-b border-white/10 pb-4">
            <Link to="/" onClick={onClose} aria-label="Itacaré Eco Resort">
              <BrandLogo tone="gold" className="h-12 sm:h-14 w-auto" />
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Fechar menu"
              className="inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-cream/25 text-cream hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          {/* Links principais + submenu expansível de Experiências com rolagem dedicada */}
          <nav
            ref={navRef}
            aria-label="Navegação mobile"
            data-lenis-prevent
            style={{
              WebkitOverflowScrolling: 'touch',
              touchAction: 'pan-y',
              scrollbarWidth: 'thin',
              scrollbarColor: 'rgba(237, 213, 163, 0.32) transparent',
            }}
            className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 sm:px-10"
          >
            <div className="min-h-full flex flex-col justify-center py-6">
              <ul className="flex flex-col gap-3.5">
                {FOOTER_NAV_ITEMS.map((item, idx) => {
                  if (item.to === '/experiencias') {
                    return (
                      <motion.li
                        key={item.to}
                        ref={expItemRef}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ delay: 0.05 * idx, duration: 0.4, ease: EASE }}
                      >
                        <button
                          type="button"
                          aria-expanded={expOpen}
                          onClick={() => setExpOpen((prev) => !prev)}
                          className={`w-full min-h-[48px] flex items-center justify-between font-sans text-[1.35rem] sm:text-[1.75rem] font-normal tracking-[0.01em] leading-tight transition-colors cursor-pointer ${
                            pathname.startsWith('/experiencias')
                              ? 'text-[#E5C27A] font-medium'
                              : 'text-cream hover:text-[#E5C27A]'
                          }`}
                        >
                          <span>{item.label}</span>
                          <motion.span
                            aria-hidden="true"
                            animate={{ rotate: expOpen ? 180 : 0 }}
                            transition={{ duration: 0.25, ease: EASE }}
                            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.06]"
                          >
                            <ChevronDown className="w-4 h-4 opacity-85" strokeWidth={1.5} />
                          </motion.span>
                        </button>

                        <AnimatePresence initial={false}>
                          {expOpen && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.34, ease: EASE }}
                              className="overflow-hidden mt-2 pl-4 border-l border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-1"
                            >
                              {EXPERIENCE_SPACES.map((space) => (
                                <li key={space.slug}>
                                  <NavLink
                                    to={`/experiencias/${space.slug}`}
                                    onClick={onClose}
                                    className={({ isActive }) =>
                                      `flex items-center min-h-[44px] font-sans text-[15px] transition-colors ${
                                        isActive
                                          ? 'text-[#E5C27A] font-medium'
                                          : 'text-cream/82 hover:text-cream'
                                      }`
                                    }
                                  >
                                    {space.navLabel}
                                  </NavLink>
                                </li>
                              ))}
                              <li className="sm:col-span-2 pt-1">
                                <Link
                                  to="/experiencias"
                                  onClick={onClose}
                                  className="flex items-center min-h-[44px] font-sans text-[14px] font-medium text-[#E5C27A]"
                                >
                                  Ver todas as experiências
                                </Link>
                              </li>
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </motion.li>
                    );
                  }

                  return (
                    <motion.li
                      key={item.to}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ delay: 0.05 * idx, duration: 0.4, ease: EASE }}
                    >
                      <NavLink
                        to={item.to}
                        onClick={onClose}
                        className={({ isActive }) =>
                          `flex items-center min-h-[48px] font-sans text-[1.35rem] sm:text-[1.75rem] font-normal tracking-[0.01em] leading-tight transition-colors ${
                            isActive ? 'text-[#E5C27A] font-medium' : 'text-cream hover:text-[#E5C27A]'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          </nav>

          {/* Rodapé fixo do Drawer — zona do polegar com CTA + atalho telefone + endereço Maps */}
          <div className="shrink-0 mx-5 sm:mx-10 border-t border-white/10 pt-5 flex flex-col gap-4">
            <ReserveButton
              ctaId="mobile-drawer-reserve"
              variant="footer-premium"
              className="w-full min-h-[48px] py-3.5"
            />
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 text-[12.5px] text-cream/76">
              <a
                href={CONTACT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2 hover:text-[#F0D39A] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#EDD5A3]/80 shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>Itacaré - BA · Praia de São José</span>
              </a>
              <a
                href={CONTACT_INFO.phones[0].telHref}
                className="inline-flex items-center gap-2 hover:text-[#F0D39A] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#EDD5A3]/80 shrink-0" strokeWidth={1.5} />
                <span>{CONTACT_INFO.phones[0].display}</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
