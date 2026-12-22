import { useEffect, useState } from 'react';
import { Layers } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#E8F0FE] via-[#F1F3F4] to-[#E8EAED] text-[#1A73E8] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="w-7 h-7 opacity-75" />
        <span className="font-heading text-xs font-semibold text-[#5F6368] max-w-[180px] leading-snug">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  const isExternal = /^https?:\/\//i.test(src);

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy={isExternal ? 'no-referrer' : undefined}
      onError={() => {
        setFailed(true);
      }}
      className={className}
    />
  );
}
