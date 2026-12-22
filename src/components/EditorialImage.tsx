import { useEffect, useState } from 'react';

interface EditorialImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackObjectPosition?: string;
  loading?: 'eager' | 'lazy';
}

export function EditorialImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  objectPosition = '50% 50%',
  fallbackObjectPosition,
  loading = 'eager',
}: EditorialImageProps) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'empty'>('primary');

  useEffect(() => {
    setStage('primary');
  }, [src, fallbackSrc]);

  if (stage === 'empty') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low via-surface-container to-secondary/40 text-primary/70 p-6 text-center ${className}`}
      >
        <span className="font-wordmark text-4xl leading-none mb-2">Aurelia</span>
        <span className="font-body text-label-sm uppercase tracking-widest text-on-surface-variant">
          Editorial Archive
        </span>
      </div>
    );
  }

  const activeSrc = stage === 'fallback' && fallbackSrc ? fallbackSrc : src;
  const activePosition =
    stage === 'fallback' && fallbackObjectPosition
      ? fallbackObjectPosition
      : objectPosition;

  return (
    <img
      src={activeSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      style={{ objectPosition: activePosition }}
      onError={() => {
        if (stage === 'primary' && fallbackSrc) {
          setStage('fallback');
        } else {
          setStage('empty');
        }
      }}
      className={className}
    />
  );
}
