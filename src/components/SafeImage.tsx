import { useState } from 'react';
import { Anchor } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

/**
 * Componente de imagem com proteção contra falhas de carregamento
 * (Zero-Broken-Image Policy).
 */
export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1F3A] via-[#132E52] to-[#1D4272] p-6 text-center text-white/90 ${className}`}
      >
        <Anchor className="mb-3 h-8 w-8 text-[#CBA85A]" aria-hidden="true" />
        <p className="max-w-xs text-sm font-medium leading-relaxed">
          {fallbackLabel ?? alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
