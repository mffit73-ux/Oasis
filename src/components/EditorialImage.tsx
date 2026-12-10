import { Building2 } from 'lucide-react';
import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B0F17] via-[#131B2B] to-[#1A2233] p-8 text-center ${className}`}
      >
        <Building2 className="h-8 w-8 text-[#C8A96E]/70" aria-hidden="true" />
        {fallbackTitle && (
          <p className="mt-3 text-xs font-medium tracking-wider text-[#F7F5F0]/70">
            {fallbackTitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
