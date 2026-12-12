import Image from 'next/image';
import { IMAGE_HOSTS } from '../lib/imageHosts';

function canOptimise(src) {
  if (typeof src !== 'string') return false;
  if (src.startsWith('/')) return !src.startsWith('//') && !/\.svg$/i.test(src);
  try {
    const url = new URL(src);
    return url.protocol === 'https:' && IMAGE_HOSTS.includes(url.hostname);
  } catch {
    return false;
  }
}

/**
 * Resized, modern-format images for site assets and Square catalog photos.
 * Anything the optimiser isn't configured for (uploaded artwork previews, unknown hosts) renders as a plain <img>.
 * `width`/`height` only reserve the aspect ratio; the rendered size comes from CSS.
 */
export default function SmartImage({ src, alt, width, height, sizes, preload, loading, fetchPriority, ...rest }) {
  if (!canOptimise(src)) {
    return <img src={src} alt={alt} loading={loading || (preload ? 'eager' : 'lazy')} decoding="async" {...rest} />;
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      preload={preload}
      loading={loading}
      fetchPriority={fetchPriority}
      {...rest}
    />
  );
}
