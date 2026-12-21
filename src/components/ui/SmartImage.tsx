import { useState, type ImgHTMLAttributes } from 'react';

interface SmartImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string | null | undefined;
  alt: string;
  priority?: boolean;
  fallbackLabel?: string;
  darkFallback?: boolean;
}

export function SmartImage({
  src,
  alt,
  priority = false,
  fallbackLabel,
  darkFallback = false,
  className = '',
  ...rest
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-6 text-center select-none ${
          darkFallback
            ? 'bg-[#0E5A64]/35 text-[#F7F3EC]/70 border border-[#F7F3EC]/12'
            : 'bg-[#EFE9DD] text-[#1A1A18]/55 border border-[#1A1A18]/10'
        } ${className}`}
      >
        <span className="font-[var(--font-editorial)] text-lg italic tracking-wide">
          El Doral San Antero
        </span>
        {fallbackLabel && (
          <span className="mt-1 text-[10px] uppercase tracking-[0.22em] opacity-75">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
