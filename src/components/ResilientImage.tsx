import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Printable Learning Preview',
  fallbackSubtitle = 'Digital Educational Collection',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EAF4FB] via-[#FAF8F3] to-[#E7F5EE] border border-[#C8E2F4] rounded-xl"
      >
        <div className="w-12 h-12 rounded-xl bg-white border border-[#C8E2F4] flex items-center justify-center mb-3 text-[#132238]">
          <BookOpen className="w-6 h-6" aria-hidden="true" />
        </div>
        <p className="font-display font-bold text-base text-[#132238]">{fallbackTitle}</p>
        <p className="text-sm text-[#3A4B63] mt-1">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
