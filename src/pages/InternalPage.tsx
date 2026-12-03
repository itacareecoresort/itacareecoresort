import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { INTERNAL_PAGES, type InternalPageSlug } from '../data/home';
import { ReserveButton } from '../components/ui/ReserveButton';
import { SeoSchema } from '../components/ui/SeoSchema';
import { TornEdgeDivider } from '../components/ui/TornEdgeDivider';

interface InternalPageProps {
  pageKey: InternalPageSlug;
}

export default function InternalPage({ pageKey }: InternalPageProps) {
  const page = INTERNAL_PAGES[pageKey];
  const relatedPages = page.relatedSlugs.map((slug) => INTERNAL_PAGES[slug]);

  return (
    <>
      <SeoSchema
        title={page.metaTitle}
        description={page.metaDescription}
        path={`/${page.slug}`}
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: page.navLabel, path: `/${page.slug}` },
        ]}
      />

      {/* Hero Editorial da Página Interna (estritamente 1 <h1> por página) */}
      <section className="relative bg-forest text-cream pt-28 pb-18 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-32 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            {/* Breadcrumb semântico (link interno estrutural) */}
            <nav
              aria-label="Trilha de navegação"
              className="mb-6 flex items-center gap-2 text-[12px] text-cream/70"
            >
              <Link
                to="/"
                className="hover:text-cream transition-colors duration-200"
              >
                Início
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-sage-muted/70" aria-hidden="true" />
              <span aria-current="page" className="text-cream/95">
                {page.navLabel}
              </span>
            </nav>

            <p className="eyebrow-label text-sage-muted mb-5">{page.eyebrow}</p>
            <h1 className="heading-hero text-cream mb-6">{page.title}</h1>
            <p className="font-sans text-[15.5px] sm:text-[17px] text-cream/85 leading-[1.72] max-w-2xl">
              {page.lead}
            </p>
          </motion.div>
        </div>

        <TornEdgeDivider fill="#F3ECE1" className="absolute bottom-0 inset-x-0 z-10 -mb-px" />
      </section>

      {/* Conteúdo Editorial Estruturado (H1 -> H2 -> H3) */}
      <section
        aria-labelledby="heading-curadoria"
        className="paper-texture py-16 sm:py-20 lg:py-28"
      >
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="eyebrow-label text-ochre mb-3">CURADORIA DO RESORT</p>
              <h2
                id="heading-curadoria"
                className="font-serif text-3xl sm:text-4xl text-ink leading-tight mb-5"
              >
                Essência do sul da Bahia
              </h2>
              <p className="text-[14.5px] md:text-[15.5px] text-ink-muted leading-[1.75] mb-8">
                {page.description}
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 sm:gap-6">
                <ReserveButton
                  ctaId="internal-reserve"
                  variant="solid"
                  magnetic
                  className="w-full sm:w-auto min-h-[48px]"
                />
                <Link
                  to="/"
                  className="inline-flex items-center justify-center sm:justify-start min-h-[44px] gap-2 text-sm font-medium text-ink hover:text-cocoa transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.35} aria-hidden="true" />
                  <span>Voltar à página inicial</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {page.highlights.map((item, idx) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.1 * (idx + 1),
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="bg-paper-soft/85 border border-ochre/20 rounded-md p-6"
                >
                  <span className="eyebrow-label text-ochre block mb-3">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif text-2xl text-ink mb-2.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {item.detail}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Malha de Links Internos Contextuais */}
          <div className="mt-16 sm:mt-20 lg:mt-24 pt-12 border-t border-ochre/25">
            <p className="eyebrow-label text-ochre mb-3">CONTINUE EXPLORANDO</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink mb-8">
              Descubra mais do Itacaré Eco Resort
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {relatedPages.map((related) => (
                <Link
                  key={related.slug}
                  to={`/${related.slug}`}
                  className="group block rounded-md bg-paper-soft/70 border border-ochre/20 p-6 transition-[border-color,background-color,transform] duration-300 hover:border-cocoa/50 hover:bg-paper-soft hover:-translate-y-0.5"
                >
                  <span className="eyebrow-label text-ochre block mb-2.5">
                    {related.navLabel}
                  </span>
                  <h3 className="font-serif text-2xl text-ink leading-snug mb-2 group-hover:text-cocoa transition-colors">
                    {related.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed mb-4">
                    {related.lead}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-ink group-hover:text-cocoa transition-colors">
                    <span>Explorar {related.navLabel.toLowerCase()}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.35}
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
