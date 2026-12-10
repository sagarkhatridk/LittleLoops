import { useState } from 'react';

export function FallbackImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  ...props
}) {
  const [hasError, setHasError] = useState(false);

  const resolvedSrc =
    src && src.startsWith('/') && !src.startsWith(import.meta.env.BASE_URL)
      ? `${import.meta.env.BASE_URL}${src.slice(1)}`
      : src;

  if (hasError || !resolvedSrc) {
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
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      onError={() => setHasError(true)}
      className={className}
      {...props}
    />
  );
}
