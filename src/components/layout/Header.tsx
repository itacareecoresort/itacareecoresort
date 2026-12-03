import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { Link, NavLink, useLocation } from 'react-router';
import { EXPERIENCE_SPACES } from '../../data/experiencias';
import { NAV_ITEMS } from '../../data/home';
import { useScrolled } from '../../hooks/useScrolled';
import { BrandLogo } from '../ui/BrandLogo';
import { ReserveButton } from '../ui/ReserveButton';
import { MobileMenuDrawer } from './MobileMenuDrawer';
import styles from './Header.module.css';

const ORGANIC_EASE = [0.22, 1, 0.36, 1] as const;

const INDICATOR_SPRING = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 30,
  mass: 0.72,
};

const HOVER_SPRING = {
  type: 'spring' as const,
  stiffness: 400,
  damping: 28,
};

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const dropdownTimerRef = useRef<number | null>(null);
  const scrolled = useScrolled(72);
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [expMenuOpen, setExpMenuOpen] = useState(false);
  const [pointerInside, setPointerInside] = useState(false);

  const isExperiencesRoute = pathname.startsWith('/experiencias');
  const isLightTopPage = pathname === '/';

  // Fecha dropdown ao mudar de rota ou pressionar Escape
  useEffect(() => {
    setExpMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!expMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expMenuOpen]);

  useEffect(() => {
    return () => {
      if (dropdownTimerRef.current !== null) {
        window.clearTimeout(dropdownTimerRef.current);
      }
    };
  }, []);

  const openExpMenu = () => {
    if (dropdownTimerRef.current !== null) {
      window.clearTimeout(dropdownTimerRef.current);
      dropdownTimerRef.current = null;
    }
    setHoveredNav('/experiencias');
    setExpMenuOpen(true);
  };

  const scheduleCloseExpMenu = () => {
    if (dropdownTimerRef.current !== null) {
      window.clearTimeout(dropdownTimerRef.current);
    }
    dropdownTimerRef.current = window.setTimeout(() => {
      setExpMenuOpen(false);
    }, 160);
  };

  // Progresso contínuo de rolagem com amortecimento orgânico via Motion
  const { scrollY, scrollYProgress } = useScroll();
  const smoothScrollY = useSpring(scrollY, {
    stiffness: 175,
    damping: 28,
    mass: 0.55,
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  // Transformações contínuas GPU-aceleradas (sem salto brusco nos 80px)
  const backdropOpacity = useTransform(smoothScrollY, [18, 128], [0, 1]);
  const backdropY = useTransform(smoothScrollY, [18, 128], [-6, 0]);
  const barPaddingY = useTransform(smoothScrollY, [18, 128], [18, 9]);
  const logoScale = useTransform(smoothScrollY, [18, 128], [1, 0.8]);

  // Desdobramento orgânico dos ramos de coqueiro atrelado ao scroll
  const palmPrimaryOpacity = useTransform(smoothScrollY, [28, 150], [0, 0.44]);
  const palmPrimaryX = useTransform(smoothScrollY, [28, 160], [42, 0]);
  const palmPrimaryRotate = useTransform(smoothScrollY, [28, 160], [5.5, 0]);

  const palmSecondaryOpacity = useTransform(smoothScrollY, [36, 165], [0, 0.3]);
  const palmSecondaryX = useTransform(smoothScrollY, [36, 175], [30, 0]);

  // Aura solar suave acompanhando o cursor pela navbar
  const pointerX = useMotionValue(-300);
  const smoothPointerX = useSpring(pointerX, {
    stiffness: 140,
    damping: 24,
    mass: 0.6,
  });

  useEffect(() => {
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', scrolled ? '#2A3120' : '#152219');
    }
  }, [scrolled]);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = headerRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set(event.clientX - rect.left - 208);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={styles.header}
        onPointerMove={handlePointerMove}
        onPointerEnter={() => setPointerInside(true)}
        onPointerLeave={() => {
          setPointerInside(false);
          setHoveredNav(null);
          scheduleCloseExpMenu();
        }}
      >
        {/* Fundo botânico musgo-oliva surgindo continuamente conforme o scroll */}
        <motion.div
          aria-hidden="true"
          style={{
            opacity: backdropOpacity,
            y: prefersReducedMotion ? 0 : backdropY,
          }}
          className={styles.scrolledBackdrop}
        >
          <div className={styles.organicLightMottle} />
          <div className={styles.topHairline} />

          {/* Aura de luz solar filtrada acompanhando o ponteiro */}
          {!prefersReducedMotion && (
            <motion.div
              style={{ x: smoothPointerX }}
              animate={{ opacity: pointerInside && scrolled ? 1 : 0 }}
              transition={{ duration: 0.45, ease: ORGANIC_EASE }}
              className={styles.pointerSunAura}
            />
          )}

          {/* Micro-animação orgânica de folhas de coqueiro dentro da navbar */}
          <div className={styles.palmFrondsLayer}>
            <motion.div
              className={styles.palmFrondPrimary}
              style={{
                opacity: palmPrimaryOpacity,
                x: prefersReducedMotion ? 0 : palmPrimaryX,
                rotate: prefersReducedMotion ? 0 : palmPrimaryRotate,
              }}
            >
              <motion.svg
                viewBox="0 0 620 220"
                fill="none"
                className="w-full h-auto"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        rotate: [-1.1, 1.4, -1.1],
                        x: [0, -4, 0],
                      }
                }
                transition={{
                  rotate: { duration: 8.2, repeat: Infinity, ease: 'easeInOut' },
                  x: { duration: 9.6, repeat: Infinity, ease: 'easeInOut' },
                }}
              >
                <g fill="#7C8A61">
                  <path
                    d="M540 12 C430 48, 326 98, 212 162"
                    stroke="#6E7C55"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <path d="M462 42 C376 58, 294 94, 218 144 C290 106, 374 74, 456 56 Z" opacity="0.92" />
                  <path d="M424 60 C334 86, 254 130, 184 190 C254 142, 336 102, 418 76 Z" opacity="0.96" />
                  <path d="M386 80 C300 116, 224 166, 162 224 C228 176, 304 130, 382 96 Z" opacity="0.9" />
                  <path d="M348 102 C270 144, 202 194, 152 246 C206 202, 276 156, 344 118 Z" opacity="0.82" />
                  <path d="M312 124 C244 168, 188 214, 150 260 C194 218, 250 176, 308 138 Z" opacity="0.72" />
                  <path d="M484 32 C414 14, 338 14, 266 34 C338 26, 412 30, 476 46 Z" opacity="0.8" />
                  <path d="M446 50 C372 38, 296 46, 226 76 C298 58, 372 54, 438 64 Z" opacity="0.86" />
                  <path d="M406 70 C332 66, 258 84, 194 122 C262 96, 334 82, 400 84 Z" opacity="0.84" />
                  <path d="M512 24 C554 68, 586 122, 602 184 C576 128, 544 78, 502 36 Z" opacity="0.85" />
                  <path d="M478 44 C518 92, 546 146, 558 206 C536 152, 508 100, 468 56 Z" opacity="0.88" />
                  <path d="M444 64 C480 114, 504 168, 510 226 C494 174, 470 122, 434 78 Z" opacity="0.8" />
                </g>
              </motion.svg>
            </motion.div>

            <motion.div
              className={styles.palmFrondSecondary}
              style={{
                opacity: palmSecondaryOpacity,
                x: prefersReducedMotion ? 0 : palmSecondaryX,
              }}
            >
              <motion.svg
                viewBox="0 0 460 180"
                fill="none"
                className="w-full h-auto"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        rotate: [0.9, -1.2, 0.9],
                        x: [0, 5, 0],
                      }
                }
                transition={{
                  rotate: { duration: 10.2, repeat: Infinity, ease: 'easeInOut' },
                  x: { duration: 11.4, repeat: Infinity, ease: 'easeInOut' },
                }}
              >
                <g fill="#65734D">
                  <path d="M420 140 C330 98, 240 72, 140 62 C236 84, 326 112, 412 152 Z" opacity="0.9" />
                  <path d="M396 152 C304 126, 212 114, 114 120 C210 128, 302 142, 390 164 Z" opacity="0.86" />
                  <path d="M432 126 C356 76, 276 38, 186 16 C272 50, 350 88, 424 138 Z" opacity="0.82" />
                  <path d="M368 164 C282 150, 198 152, 112 170 C198 164, 282 164, 362 174 Z" opacity="0.74" />
                </g>
              </motion.svg>
            </motion.div>
          </div>

          {/* Fio dourado sutil indicando progresso de leitura da página */}
          <div className={styles.scrollProgressTrack}>
            <motion.div
              style={{ scaleX: smoothProgress }}
              className={styles.scrollProgressBar}
            />
          </div>
        </motion.div>

        {/* Conteúdo principal da barra com entrada coreografada suave */}
        <motion.div
          style={{
            paddingTop: barPaddingY,
            paddingBottom: barPaddingY,
          }}
          className={styles.innerBar}
        >
          {/* Mobile Esquerda: Gatilho Menu Drawer (mantém a marca centralizada no meio) */}
          <div className={styles.mobileLeftSlot}>
            <motion.button
              type="button"
              onClick={() => setDrawerOpen(true)}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              transition={HOVER_SPRING}
              aria-label="Abrir menu de navegação"
              aria-expanded={drawerOpen}
              aria-controls="mobile-menu-drawer"
              className={`${styles.mobileMenuBtn} ${
                scrolled || !isLightTopPage
                  ? 'text-cream border border-cream/35 bg-black/25 hover:bg-black/35'
                  : 'text-ink border border-ink/25 bg-paper/65 hover:bg-paper/85'
              }`}
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </motion.button>
          </div>

          {/* Mobile Centro / Desktop Esquerda: Logo oficial (#997C43) */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: ORGANIC_EASE }}
            style={{ scale: prefersReducedMotion ? 1 : logoScale }}
            className={`${styles.logoAnchor} lg:ml-4 xl:ml-6`}
          >
            <Link
              to="/"
              aria-label="Itacaré Eco Resort — Página inicial"
              className="inline-flex items-center focus-visible:outline-cream"
            >
              <motion.span
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                transition={HOVER_SPRING}
                className="inline-flex items-center"
              >
                <BrandLogo
                  tone="gold"
                  className={`h-12 sm:h-[72px] lg:h-[94px] w-auto ${
                    scrolled || !isLightTopPage ? 'logo-glass-visible' : ''
                  }`}
                />
              </motion.span>
            </Link>
          </motion.div>

          {/* Centro: Links editoriais + Dropdown de Experiências */}
          <nav
            aria-label="Navegação principal"
            className={styles.navList}
            onMouseLeave={() => {
              setHoveredNav(null);
              scheduleCloseExpMenu();
            }}
          >
            {NAV_ITEMS.map((item, idx) => {
              const isExperiencesItem = item.to === '/experiencias';
              const isDimmed = hoveredNav !== null && hoveredNav !== item.to;

              if (isExperiencesItem) {
                const showUnderline =
                  hoveredNav !== null
                    ? hoveredNav === item.to
                    : isExperiencesRoute || expMenuOpen;
                const showHalo = (hoveredNav === item.to || expMenuOpen) && scrolled;

                return (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.08 + idx * 0.045,
                      ease: ORGANIC_EASE,
                    }}
                    className={styles.dropdownHost}
                    onMouseEnter={openExpMenu}
                    onMouseLeave={scheduleCloseExpMenu}
                  >
                    <div className={styles.dropdownTriggerGroup}>
                      <Link
                        to={item.to}
                        onFocus={openExpMenu}
                        aria-haspopup="menu"
                        aria-expanded={expMenuOpen}
                        className={`${styles.navLink} ${
                          isExperiencesRoute || expMenuOpen
                            ? 'text-white font-medium'
                            : isDimmed
                              ? 'text-cream/65'
                              : 'text-cream/95 hover:text-white'
                        }`}
                      >
                        {showHalo && (
                          <motion.span
                            layoutId="navbar-hover-halo"
                            transition={INDICATOR_SPRING}
                            className={styles.navHoverHalo}
                          />
                        )}
                        <motion.span
                          animate={{
                            y:
                              (hoveredNav === item.to || expMenuOpen) &&
                              !prefersReducedMotion
                                ? -1.5
                                : 0,
                          }}
                          transition={HOVER_SPRING}
                          className={`${styles.navLinkLabel} inline-flex items-center gap-1.5`}
                        >
                          <span>{item.label}</span>
                          <motion.span
                            aria-hidden="true"
                            animate={{ rotate: expMenuOpen ? 180 : 0 }}
                            transition={HOVER_SPRING}
                            className="inline-flex items-center"
                          >
                            <ChevronDown className="w-3.5 h-3.5 opacity-80" strokeWidth={1.6} />
                          </motion.span>
                        </motion.span>
                        {showUnderline && (
                          <motion.span
                            layoutId="navbar-golden-indicator"
                            transition={INDICATOR_SPRING}
                            className={styles.goldenUnderline}
                          />
                        )}
                      </Link>
                    </div>

                    {/* Painel Dropdown Editorial com todas as 10 experiências */}
                    <AnimatePresence>
                      {expMenuOpen && (
                        <motion.div
                          role="menu"
                          aria-label="Lista de experiências do Itacaré Eco Resort"
                          data-lenis-prevent
                          initial={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: 10, scale: 0.985 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: 6, scale: 0.985 }
                          }
                          transition={{ duration: 0.28, ease: ORGANIC_EASE }}
                          onMouseEnter={openExpMenu}
                          onMouseLeave={scheduleCloseExpMenu}
                          className={styles.dropdownPanel}
                        >
                          <div className={styles.dropdownGrid}>
                            {EXPERIENCE_SPACES.map((space, spaceIdx) => {
                              const targetPath = `/experiencias/${space.slug}`;
                              const isCurrent = pathname === targetPath;
                              return (
                                <motion.div
                                  key={space.slug}
                                  initial={
                                    prefersReducedMotion
                                      ? false
                                      : { opacity: 0, y: 6 }
                                  }
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{
                                    duration: 0.24,
                                    delay: spaceIdx * 0.018,
                                    ease: ORGANIC_EASE,
                                  }}
                                >
                                  <Link
                                    role="menuitem"
                                    to={targetPath}
                                    onClick={() => setExpMenuOpen(false)}
                                    className={`${styles.dropdownItem} ${
                                      isCurrent ? styles.dropdownItemActive : ''
                                    }`}
                                  >
                                    <span>{space.navLabel}</span>
                                  </Link>
                                </motion.div>
                              );
                            })}
                          </div>

                          <div className={styles.dropdownFooter}>
                            <Link
                              to="/experiencias"
                              onClick={() => setExpMenuOpen(false)}
                              className={styles.dropdownAllLink}
                            >
                              Ver todas as experiências
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.08 + idx * 0.045,
                    ease: ORGANIC_EASE,
                  }}
                >
                  <NavLink
                    to={item.to}
                    onMouseEnter={() => {
                      setHoveredNav(item.to);
                      setExpMenuOpen(false);
                    }}
                    onFocus={() => {
                      setHoveredNav(item.to);
                      setExpMenuOpen(false);
                    }}
                    onBlur={() => setHoveredNav(null)}
                    className={({ isActive }) =>
                      `${styles.navLink} ${
                        isActive
                          ? 'text-white font-medium'
                          : isDimmed
                            ? 'text-cream/65'
                            : 'text-cream/95 hover:text-white'
                      }`
                    }
                  >
                    {({ isActive }) => {
                      const isHomeDefault =
                        pathname === '/' &&
                        scrolled &&
                        hoveredNav === null &&
                        item.to === '/o-resort';
                      const showUnderline =
                        hoveredNav !== null
                          ? hoveredNav === item.to
                          : isActive || isHomeDefault;
                      const showHalo = hoveredNav === item.to && scrolled;

                      return (
                        <>
                          {showHalo && (
                            <motion.span
                              layoutId="navbar-hover-halo"
                              transition={INDICATOR_SPRING}
                              className={styles.navHoverHalo}
                            />
                          )}
                          <motion.span
                            animate={{
                              y: hoveredNav === item.to && !prefersReducedMotion ? -1.5 : 0,
                            }}
                            transition={HOVER_SPRING}
                            className={styles.navLinkLabel}
                          >
                            {item.label}
                          </motion.span>
                          {showUnderline && (
                            <motion.span
                              layoutId="navbar-golden-indicator"
                              transition={INDICATOR_SPRING}
                              className={styles.goldenUnderline}
                            />
                          )}
                        </>
                      );
                    }}
                  </NavLink>
                </motion.div>
              );
            })}
          </nav>

          {/* Direita: CTA magnético Reservar */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.24, ease: ORGANIC_EASE }}
            className={styles.rightActionsSlot}
          >
            <div className="hidden lg:block">
              <ReserveButton
                ctaId="header-reserve"
                variant={scrolled ? 'navbar-glass' : 'navbar-hero'}
                magnetic
              />
            </div>

            <div className="lg:hidden">
              <ReserveButton
                ctaId="mobile-header-reserve"
                variant={scrolled || !isLightTopPage ? 'navbar-glass' : 'navbar-solid'}
                compact
              />
            </div>
          </motion.div>
        </motion.div>
      </header>

      <MobileMenuDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
