import { useState } from 'react';
import { Music } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  fallbackTitle: string;
  priority?: boolean;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  fallbackTitle,
  priority = false,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-[#0E3B2E] text-white flex flex-col items-center justify-center p-8 text-center ${aspectClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 30% 20%, #C49328 0%, transparent 55%), radial-gradient(circle at 75% 80%, #1C5C49 0%, transparent 50%)',
          }}
        />
        <Music className="w-8 h-8 text-[#E3BA58] mb-3 relative z-10" aria-hidden="true" />
        <p className="font-display text-xl font-semibold relative z-10 max-w-xs text-balance">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#ECEFE9] ${aspectClassName} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
      />
    </div>
  );
}
