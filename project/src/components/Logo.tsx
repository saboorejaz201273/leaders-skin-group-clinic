import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'gold';
  animated?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'dark',
  animated = false,
  size = 'md',
}) => {
  const sizeMap = {
    sm: { height: 'h-8', text: 'text-base', subText: 'text-[9px]' },
    md: { height: 'h-10', text: 'text-lg', subText: 'text-[10px]' },
    lg: { height: 'h-14', text: 'text-2xl', subText: 'text-xs' },
    xl: { height: 'h-20', text: 'text-3xl', subText: 'text-sm' },
  };

  const currentSize = sizeMap[size];

  // Colors
  const emeraldColor = '#0D3B2E';
  const goldColor = '#C9A96E';
  const whiteColor = '#FFFFFF';

  let primarySvgColor = variant === 'light' ? whiteColor : (variant === 'gold' ? goldColor : emeraldColor);
  let accentSvgColor = goldColor;

  return (
    <div className={`inline-flex items-center gap-3 select-none cursor-pointer group ${className}`}>
      {/* Emblem SVG */}
      <div className={`relative ${currentSize.height} aspect-square flex items-center justify-center transition-transform duration-500 group-hover:scale-105`}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-full h-full ${animated ? 'animate-pulse' : ''}`}
        >
          {/* Outer Gold Crest / Laurel Wreath Circle */}
          <circle
            cx="50"
            cy="50"
            r="44"
            stroke={accentSvgColor}
            strokeWidth="1.5"
            strokeDasharray="4 2"
            className="opacity-70 group-hover:opacity-100 transition-opacity"
          />
          <circle
            cx="50"
            cy="50"
            r="38"
            stroke={primarySvgColor}
            strokeWidth="2"
          />

          {/* Elegant "L" Monogram & Lotus Leaf Accent */}
          <path
            d="M 40 30 V 68 H 64 C 67 68 68 66 68 64"
            stroke={primarySvgColor}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Botanical Petal Accent */}
          <path
            d="M 52 32 C 58 26 66 30 64 38 C 58 40 52 38 52 32 Z"
            fill={accentSvgColor}
          />
          <path
            d="M 58 42 C 64 38 70 42 68 50 C 62 50 58 46 58 42 Z"
            fill={accentSvgColor}
            opacity="0.8"
          />
          {/* Small Star */}
          <circle cx="38" cy="30" r="2.5" fill={accentSvgColor} />
        </svg>
      </div>

      {/* Typography */}
      <div className="flex flex-col">
        <span
          className={`font-serif-luxury font-bold tracking-tight leading-none ${currentSize.text}`}
          style={{
            color: variant === 'light' ? '#FFFFFF' : (variant === 'gold' ? '#C9A96E' : '#0D3B2E'),
          }}
        >
          LEADERS
        </span>
        <span
          className={`font-sans uppercase tracking-[0.25em] font-medium leading-tight mt-0.5 ${currentSize.subText}`}
          style={{
            color: variant === 'light' ? 'rgba(255,255,255,0.8)' : '#C9A96E',
          }}
        >
          SKIN GROUP & CLINIC
        </span>
      </div>
    </div>
  );
};
