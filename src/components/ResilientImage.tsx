import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackIcon?: string;
  width: number;
  height: number;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackIcon = 'code',
  width,
  height,
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-gutter-sm bg-gradient-to-br from-surface-container to-surface-container-lowest text-on-surface-variant p-gutter-lg text-center"
      >
        <span className="material-symbols-outlined text-headline-lg text-secondary" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-mono text-mono-sm text-on-surface">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      loading={loading}
      width={width}
      height={height}
      className={className}
    />
  );
}
