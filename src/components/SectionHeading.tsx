import React from 'react';

interface SectionHeadingProps {
  en: string;
  ja: string;
  tone?: 'sky' | 'white' | 'ice';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  en,
  ja,
  tone = 'sky',
  className = '',
}) => {
  const enColor =
    tone === 'white'
      ? 'text-white'
      : tone === 'ice'
      ? 'text-[#7BC8F6]'
      : 'text-[#2E98D4]';

  const jaColor =
    tone === 'white'
      ? 'text-white/90'
      : tone === 'ice'
      ? 'text-sky-100/80'
      : 'text-[#2E98D4]';

  return (
    <div className={`text-center ${className}`}>
      <h2
        className={`font-script text-5xl sm:text-6xl md:text-[68px] font-normal leading-none tracking-wide ${enColor}`}
      >
        {en}
      </h2>
      <p
        className={`text-[11px] sm:text-xs font-medium tracking-[0.28em] mt-2 ${jaColor}`}
      >
        {ja}
      </p>
    </div>
  );
};
