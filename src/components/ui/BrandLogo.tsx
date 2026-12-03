import rawLogoPicture from '../../assets/brand/logo-itacare.webp?format=webp&w=480;960&as=picture';
import type { ImagetoolsPicture } from '../../types/media';

const logoPicture = rawLogoPicture as ImagetoolsPicture;

interface BrandLogoProps {
  tone?: 'cream' | 'gold';
  className?: string;
  sizes?: string;
}

/**
 * Assinatura visual oficial do Itacaré Eco Resort em alta resolução via vite-imagetools.
 * - tone="gold" (padrão): preserva a cor original da marca (#997C43).
 * - tone="cream": variante clara (#F6F1E9) opcional.
 */
export function BrandLogo({
  tone = 'gold',
  className = 'h-11 w-auto',
  sizes = '(max-width: 640px) 220px, 420px',
}: BrandLogoProps) {
  const toneFilter =
    tone === 'cream'
      ? 'brightness-0 invert-[96%] sepia-[11%] saturate-[275%] hue-rotate-[336deg] brightness-[101%] contrast-[95%]'
      : '';

  return (
    <picture className="inline-flex items-center shrink-0">
      {Object.entries(logoPicture.sources).map(([format, srcSet]) => (
        <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
      ))}
      <img
        src={logoPicture.img.src}
        width={logoPicture.img.w}
        height={logoPicture.img.h}
        alt="Itacaré Eco Resort"
        loading="eager"
        decoding="async"
        className={`object-contain select-none transition-[height,transform,filter] duration-500 ease-out ${toneFilter} ${className}`}
      />
    </picture>
  );
}
