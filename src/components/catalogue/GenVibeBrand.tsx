import React from 'react';

export const GENVIBE_LOGO_SRC = '/assets/aistudio/Logo_Gen_ef24a9d7.jpg';

interface GenVibeLogoProps {
  variant?: 'full' | 'compact' | 'mark';
  className?: string;
}

/**
 * Official GenVibe Solutions brand mark & lockup rendered from the supplied logo asset.
 * Uses tight crop coordinates derived from the 574x567 source image and mix-blend-multiply
 * so the white artwork ground integrates cleanly on white and off-white paper surfaces.
 */
export const GenVibeLogo: React.FC<GenVibeLogoProps> = ({
  variant = 'full',
  className = '',
}) => {
  if (variant === 'mark') {
    return (
      <div
        className={`relative overflow-hidden select-none shrink-0 aspect-[11/10] ${className || 'w-7'}`}
        role="img"
        aria-label="GenVibe Solutions emblem"
      >
        <img
          src={GENVIBE_LOGO_SRC}
          alt="GenVibe Solutions emblem"
          draggable={false}
          className="absolute max-w-none pointer-events-none mix-blend-multiply"
          style={{
            width: '182%',
            height: 'auto',
            left: '-44.4%',
            top: '-23%',
          }}
        />
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center gap-2 select-none ${className}`}>
        <GenVibeLogo variant="mark" className="w-8" />
        <div className="flex items-baseline gap-1.5 leading-none">
          <span className="font-extrabold tracking-tight text-[15px] text-[#092653]">
            Gen<span className="text-[#62C900]">Vibe</span>
          </span>
          <span className="hidden min-[420px]:inline text-[10px] font-semibold tracking-[0.18em] uppercase text-[#142D4E]">
            Solutions
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden select-none shrink-0 aspect-[438/426] ${className || 'w-[126px]'}`}
    >
      <img
        src={GENVIBE_LOGO_SRC}
        alt="GenVibe Solutions official logo"
        draggable={false}
        className="absolute max-w-none pointer-events-none mix-blend-multiply"
        style={{
          width: '130%',
          height: 'auto',
          left: '-15%',
          top: '-14%',
        }}
      />
    </div>
  );
};
