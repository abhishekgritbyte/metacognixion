// =============================================================================
// FILE: components/ui/OptimizedImage.tsx
// Optimized Image Component with blur placeholder
// =============================================================================

import Image, { ImageProps } from 'next/image';

// -----------------------------------------------------------------------------
// BLUR DATA URL GENERATOR
// -----------------------------------------------------------------------------

// Generate a tiny blur placeholder
function shimmer(w: number, h: number): string {
  return `
    <svg width="${w}" height="${h}" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
      <defs>
        <linearGradient id="g">
          <stop stop-color="#1e293b" offset="0%" />
          <stop stop-color="#334155" offset="50%" />
          <stop stop-color="#1e293b" offset="100%" />
        </linearGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="#1e293b" />
      <rect id="r" width="${w}" height="${h}" fill="url(#g)" />
      <animate xlink:href="#r" attributeName="x" from="-${w}" to="${w}" dur="1s" repeatCount="indefinite"  />
    </svg>
  `;
}

function toBase64(str: string): string {
  return typeof window === 'undefined'
    ? Buffer.from(str).toString('base64')
    : window.btoa(str);
}

// Default blur data URL
const defaultBlurDataURL = `data:image/svg+xml;base64,${toBase64(shimmer(700, 475))}`;

// -----------------------------------------------------------------------------
// OPTIMIZED IMAGE COMPONENT
// -----------------------------------------------------------------------------

interface OptimizedImageProps extends Omit<ImageProps, 'placeholder' | 'blurDataURL'> {
  aspectRatio?: '16/9' | '4/3' | '1/1' | '3/2';
  showShimmer?: boolean;
}

export function OptimizedImage({
  aspectRatio = '16/9',
  showShimmer = true,
  className = '',
  alt,
  ...props
}: OptimizedImageProps) {
  const aspectClasses = {
    '16/9': 'aspect-video',
    '4/3': 'aspect-[4/3]',
    '1/1': 'aspect-square',
    '3/2': 'aspect-[3/2]',
  };

  return (
    <div className={`relative overflow-hidden ${aspectClasses[aspectRatio]} ${className}`}>
      <Image
        {...props}
        alt={alt}
        fill
        className="object-cover"
        placeholder={showShimmer ? 'blur' : 'empty'}
        blurDataURL={showShimmer ? defaultBlurDataURL : undefined}
        sizes={props.sizes || '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'}
      />
    </div>
  );
}

// -----------------------------------------------------------------------------
// AVATAR IMAGE
// -----------------------------------------------------------------------------

interface AvatarProps {
  src?: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  fallback?: string;
}

export function Avatar({ src, alt, size = 'md', fallback }: AvatarProps) {
  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-lg',
  };

  const pixelSizes = {
    sm: 32,
    md: 40,
    lg: 48,
    xl: 64,
  };

  // Get initials from alt text
  const initials = alt
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  if (!src) {
    return (
      <div
        className={`
          ${sizes[size]} rounded-full bg-gradient-to-br from-cyan-500 to-blue-500
          flex items-center justify-center text-white font-semibold
        `}
      >
        {fallback || initials}
      </div>
    );
  }

  return (
    <div className={`${sizes[size]} relative rounded-full overflow-hidden`}>
      <Image
        src={src}
        alt={alt}
        width={pixelSizes[size]}
        height={pixelSizes[size]}
        className="object-cover"
      />
    </div>
  );
}

// -----------------------------------------------------------------------------
// HERO IMAGE
// -----------------------------------------------------------------------------

interface HeroImageProps {
  src: string;
  alt: string;
  priority?: boolean;
}

export function HeroImage({ src, alt, priority = true }: HeroImageProps) {
  return (
    <div className="relative w-full h-[50vh] min-h-[400px] max-h-[600px]">
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="object-cover"
        placeholder="blur"
        blurDataURL={defaultBlurDataURL}
        sizes="100vw"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
    </div>
  );
}

// -----------------------------------------------------------------------------
// LOGO IMAGE
// -----------------------------------------------------------------------------

interface LogoImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

export function LogoImage({ src, alt, width = 120, height = 40, className = '' }: LogoImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={`object-contain ${className}`}
      priority
    />
  );
}

export default OptimizedImage;
