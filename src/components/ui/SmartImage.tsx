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
            ? 'bg-[#4A3C35]/75 text-[#DBD6CC]/75 border border-[#9EA3A6]/22'
            : 'bg-[#9EA3A6]/25 text-[#4A3C35]/70 border border-[#8A8074]/25'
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
