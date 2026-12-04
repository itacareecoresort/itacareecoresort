import { Mail, MapPin, Phone } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router';
import { CONTACT_INFO, FOOTER_NAV_ITEMS, SOCIAL_LINKS } from '../../data/home';
import { BrandLogo } from '../ui/BrandLogo';
import { ReserveButton } from '../ui/ReserveButton';

const SPRING_SOCIAL = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 22,
};

function SocialIcon({ name }: { name: (typeof SOCIAL_LINKS)[number]['name'] }) {
  if (name === 'Instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-[18px] h-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.95" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[18px] h-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path
        d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2V3Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Footer() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer className="bg-forest-deep text-cream font-sans pb-[env(safe-area-inset-bottom,0px)]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Linha Superior: Marca ampliada + Navegação + Redes + Reservar */}
        <div className="py-12 sm:py-14 lg:py-16 border-b border-white/10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-10">
          <Link
            to="/"
            aria-label="Itacaré Eco Resort"
            className="inline-flex items-center self-start lg:self-auto"
          >
            <motion.span
              whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
              transition={SPRING_SOCIAL}
              className="inline-flex items-center"
            >
              <BrandLogo
                tone="gold"
                sizes="(max-width: 640px) 220px, 440px"
                className="h-20 sm:h-28 lg:h-40 w-auto"
              />
            </motion.span>
          </Link>

          <nav aria-label="Navegação do rodapé">
            <ul className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] font-medium tracking-[0.02em] text-cream/85">
              {FOOTER_NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center min-h-[40px] hover:text-[#F0D39A] transition-colors duration-250"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-wrap items-center justify-between sm:justify-start gap-4 sm:gap-5">
            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.08 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.93 }}
                  transition={SPRING_SOCIAL}
                  className="inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/[0.07] text-cream/85 hover:bg-[#997C43]/30 hover:text-[#F5DCAA] transition-[background-color,color] duration-250"
                >
                  <SocialIcon name={social.name} />
                </motion.a>
              ))}
            </div>

            <ReserveButton
              ctaId="footer-reserve"
              variant="footer-premium"
              magnetic
              className="flex-1 sm:flex-initial min-h-[46px]"
            />
          </div>
        </div>

        {/* Faixa de Contato e Endereço: Maps, Discador + WhatsApp e E-mail */}
        <div className="py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-10 text-[13.5px] leading-[1.65] text-cream/78">
          {/* Endereço com redirecionamento para o Google Maps */}
          <div className="flex items-start gap-2.5 sm:col-span-2 lg:col-span-1">
            <MapPin
              className="w-4 h-4 text-[#EDD5A3]/80 shrink-0 mt-1"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-cream/55 mb-1">
                Endereço
              </p>
              <a
                href={CONTACT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir endereço do Itacaré Eco Resort no Google Maps"
                className="inline-block py-0.5 text-cream/85 hover:text-[#F0D39A] transition-colors duration-250"
              >
                {CONTACT_INFO.address}
              </a>
            </div>
          </div>

          {/* Telefones — todos com discador (tel:) + atalho direto para WhatsApp */}
          <div className="flex items-start gap-2.5">
            <Phone
              className="w-4 h-4 text-[#EDD5A3]/80 shrink-0 mt-1"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-cream/55 mb-1">
                Telefones
              </p>
              <ul className="flex flex-col gap-1">
                {CONTACT_INFO.phones.map((phone) => (
                  <li
                    key={phone.telHref}
                    className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 min-h-[36px]"
                  >
                    <a
                      href={phone.telHref}
                      className="inline-flex items-center py-1 text-cream/88 hover:text-[#F0D39A] transition-colors duration-250 tabular-nums"
                    >
                      {phone.display}
                    </a>
                    {phone.whatsappHref ? (
                      <a
                        href={phone.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Conversar via WhatsApp em ${phone.display}`}
                        className="inline-flex items-center py-1 px-2 rounded-full bg-white/[0.06] text-[11.5px] font-medium text-[#EDD5A3] hover:bg-[#997C43]/30 transition-colors duration-250"
                      >
                        WhatsApp
                      </a>
                    ) : (
                      <span className="text-[11.5px] text-cream/52">
                        {phone.type}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contato por E-mail */}
          <div className="flex items-start gap-2.5">
            <Mail
              className="w-4 h-4 text-[#EDD5A3]/80 shrink-0 mt-1"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-cream/55 mb-1">
                E-mail
              </p>
              <ul className="flex flex-col gap-1">
                {CONTACT_INFO.emails.map((email) => (
                  <li key={email}>
                    <a
                      href={`mailto:${email}`}
                      className="inline-flex items-center py-1 text-cream/88 hover:text-[#F0D39A] transition-colors duration-250 break-words"
                    >
                      {email}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Faixa de Créditos */}
        <div className="border-t border-white/10 py-5 pr-16 flex items-center justify-center sm:justify-between flex-wrap gap-2 text-[12px] text-cream/55">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} Itacaré Eco Resort. Todos os direitos reservados.
          </p>
          <a
            href="https://www.criade.art.br/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-center sm:text-right text-cream/65 hover:text-[#F0D39A] transition-colors duration-250"
          >
            Criado e desenvolvido por{' '}
            <span className="text-[#EDD5A3] font-medium">
              Criade Comunicação e Design
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
