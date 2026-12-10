import { useState } from 'react';
import { Film } from 'lucide-react';

interface StudioImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function StudioImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: StudioImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EBE9E1] text-[#111111] p-6 select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <Film className="w-7 h-7 mb-3 text-[#55544F]" strokeWidth={1.5} />
        <span className="font-mono-tech text-xs uppercase tracking-wider text-center text-[#55544F]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
