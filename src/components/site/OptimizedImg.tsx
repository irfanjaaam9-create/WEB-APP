import Image from 'next/image';
import type { CSSProperties } from 'react';

/**
 * Fills its positioned parent with a responsive, AVIF/WebP image served by Next.js.
 * Site photos (/media/...) and Cloudinary uploads are optimized; any other address
 * falls back to a plain <img> so an unexpected admin URL never breaks the page.
 */
const OPTIMIZABLE = /^\/(?!\/)|^https:\/\/res\.cloudinary\.com\//;

export default function OptimizedImg({
  src,
  alt,
  sizes = '100vw',
  className = '',
  style,
  eager = false,
}: {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  style?: CSSProperties;
  /** Above-the-fold image: load immediately with high priority (LCP). */
  eager?: boolean;
}) {
  if (!OPTIMIZABLE.test(src)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt} className={`absolute inset-0 h-full w-full ${className}`} style={style} loading={eager ? 'eager' : 'lazy'} />
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      style={style}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      quality={75}
    />
  );
}
