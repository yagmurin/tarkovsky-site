import { useEffect, useState } from 'react';

interface ExhibitionImageProps {
  src: string;
  alt: string;
  variant?: 'cover' | 'portrait' | 'work' | 'logo';
  className?: string;
  imgClassName?: string;
}

export function ExhibitionImage({
  src,
  alt,
  variant = 'work',
  className = '',
  imgClassName = '',
}: ExhibitionImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (variant === 'logo') {
    if (!hasError) {
      return (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`object-contain block border border-transparent dark:border-[#2F3733] dark:brightness-[0.84] dark:contrast-[1.03] transition-[filter,border-color] duration-200 ${imgClassName}`}
        />
      );
    }

    return (
      <span
        aria-label={alt}
        className={`inline-flex items-center justify-center border border-[#D6D0C4] dark:border-[#2F3733] bg-[#EAE6DC] dark:bg-[#222825] font-serif text-[#3F5246] dark:text-[#87A692] tracking-[0.14em] select-none ${className}`}
      >
        AT
      </span>
    );
  }

  if (variant === 'cover') {
    return (
      <div
        className={`relative overflow-hidden bg-[#EAE6DC] dark:bg-[#222825] ${className}`}
        data-image-src={src}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover object-right block dark:brightness-[0.78] dark:contrast-[1.04] transition-[filter] duration-300 ${imgClassName}`}
          />
        ) : (
          <div
            role="img"
            aria-label={alt}
            className="w-full h-full bg-gradient-to-br from-[#EFECE4] via-[#EAE6DC] to-[#DFD9CC] dark:from-[#222825] dark:via-[#1D2320] dark:to-[#181C1A] relative"
          />
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#EAE6DC] dark:bg-[#222825] ${className}`}
      data-image-src={src}
    >
      {!hasError ? (
        <>
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover block dark:brightness-[0.8] dark:contrast-[1.03] transition-[filter] duration-300 ${imgClassName}`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-transparent dark:ring-[#2F3733] transition-shadow duration-200"
          />
        </>
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full flex items-center justify-center bg-gradient-to-b from-[#EDE9E0] to-[#E2DDD1] dark:from-[#222825] dark:to-[#1B201D] p-6"
        >
          <div className="w-full h-full border border-[#D6D0C4] dark:border-[#2F3733]" />
        </div>
      )}
    </div>
  );
}
