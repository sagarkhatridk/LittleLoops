import { useState } from 'react';

export function FallbackImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  ...props
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-[#EFE5D8] text-[#806D60] text-xs tracking-wider uppercase p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span>{alt || 'Little Loops'}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setHasError(true)}
      className={className}
      {...props}
    />
  );
}
