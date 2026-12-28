import { useState } from 'react';
import { cn, getInitials } from '../lib/utils.ts';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  isAvatar?: boolean;
}

export function SafeImage({
  src,
  alt,
  className,
  fallbackTitle,
  isAvatar = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex items-center justify-center bg-gradient-to-br from-[#4DFF14]/18 via-[#111411] to-[#1D7E00]/22 text-white select-none',
          isAvatar ? 'font-display font-bold text-xl tracking-tight' : 'p-6 text-center',
          className
        )}
      >
        <span className={isAvatar ? '' : 'font-display font-semibold text-sm text-slate-200'}>
          {isAvatar ? getInitials(fallbackTitle || alt) : fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
