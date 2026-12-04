import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ReactLenis, type LenisRef } from 'lenis/react';
import { MotionConfig } from 'motion/react';
import { Outlet, useLocation } from 'react-router';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { BrandPreloader } from '../components/ui/BrandPreloader';
import { WhatsAppFloat } from '../components/ui/WhatsAppFloat';

gsap.registerPlugin(ScrollTrigger);

export function MainLayout() {
  const lenisRef = useRef<LenisRef>(null);
  const { pathname } = useLocation();

  // Sincronização exata do Lenis com gsap.ticker e ScrollTrigger
  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  // Reseta posição de scroll e recalcula triggers na troca de rota
  useEffect(() => {
    const lenis = lenisRef.current?.lenis;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    const timeout = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => window.clearTimeout(timeout);
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        ref={lenisRef}
        root
        options={{
          autoRaf: false,
          duration: 1.2,
          smoothWheel: true,
        }}
      >
        <div className="min-h-screen flex flex-col bg-paper text-ink">
          <BrandPreloader />
          <a
            href="#conteudo-principal"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-md focus:bg-forest focus:text-cream focus:text-sm"
          >
            Pular para o conteúdo principal
          </a>
          <Header />
          <main id="conteudo-principal" className="flex-1">
            <Outlet />
          </main>
          <Footer />
          <WhatsAppFloat />
        </div>
      </ReactLenis>
    </MotionConfig>
  );
}
