import type { ImagetoolsPicture } from '../../types/media';

interface ResponsiveImageProps {
  picture: ImagetoolsPicture;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}

export function ResponsiveImage({
  picture,
  alt,
  sizes = '100vw',
  priority = false,
  className = 'block w-full h-full',
  imgClassName = 'w-full h-full object-cover',
}: ResponsiveImageProps) {
  return (
    <picture className={className}>
      {Object.entries(picture.sources).map(([format, srcSet]) => (
        <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
      ))}
      <img
        src={picture.img.src}
        width={picture.img.w}
        height={picture.img.h}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={imgClassName}
      />
    </picture>
  );
}
