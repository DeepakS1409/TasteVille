import React from 'react';

/**
 * Original TasteVille restaurant brand logo with an artisanal food-inspired SVG emblem.
 * Supports light (for dark/charcoal backgrounds) and dark (for cream backgrounds) variants.
 */
export function TasteVilleLogo({
  variant = 'dark',
  size = 'md',
  showTagline = false,
  className = '',
}) {
  const isLight = variant === 'light';
  const primaryText = isLight ? '#FDF8F2' : '#1E1D22';
  const subText = isLight ? '#E6D5C3' : '#5E5650';

  const dimensions = {
    sm: { icon: 34, titleSize: '1.25rem', tagSize: '0.62rem', gap: '0.55rem' },
    md: { icon: 42, titleSize: '1.5rem', tagSize: '0.68rem', gap: '0.65rem' },
    lg: { icon: 72, titleSize: 'clamp(2.25rem, 5vw, 3.5rem)', tagSize: '0.82rem', gap: '1rem' },
  }[size] || { icon: 42, titleSize: '1.5rem', tagSize: '0.68rem', gap: '0.65rem' };

  return (
    <span
      className={`tv-logo tv-logo--${size} ${className}`.trim()}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: dimensions.gap,
        userSelect: 'none',
      }}
    >
      <svg
        width={dimensions.icon}
        height={dimensions.icon}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <defs>
          <linearGradient id="tvLogoOrange" x1="18" y1="16" x2="102" y2="104" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EB6E1F" />
            <stop offset="100%" stopColor="#B84309" />
          </linearGradient>
          <linearGradient id="tvLogoGold" x1="35" y1="24" x2="85" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5D6B3" />
            <stop offset="100%" stopColor="#D69249" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="54" stroke="url(#tvLogoOrange)" strokeWidth="2.8" />
        <circle
          cx="60"
          cy="60"
          r="47"
          stroke="url(#tvLogoGold)"
          strokeWidth="1.2"
          strokeDasharray="3 4"
          opacity="0.75"
        />
        <path
          d="M60 22C60 22 66 29 63.5 35C61.8 39 57.5 39 56.5 34.5C55.8 31 60 22 60 22Z"
          fill="url(#tvLogoOrange)"
        />
        <path d="M49 28C49 28 52.5 32.5 51 36.5" stroke="url(#tvLogoGold)" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M71 28C71 28 67.5 32.5 69 36.5" stroke="url(#tvLogoGold)" strokeWidth="1.8" strokeLinecap="round" />
        <path
          d="M29 69C29 50.8 42.9 37 60 37C77.1 37 91 50.8 91 69H29Z"
          fill="url(#tvLogoOrange)"
          fillOpacity="0.16"
          stroke="url(#tvLogoOrange)"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <circle cx="60" cy="34.5" r="3.2" fill="url(#tvLogoOrange)" />
        <path d="M60 47C53 52 51 60 56 64C61 60 63 52 60 47Z" fill="url(#tvLogoGold)" opacity="0.92" />
        <path d="M60 47C67 52 69 60 64 64C59 60 57 52 60 47Z" fill="url(#tvLogoOrange)" opacity="0.88" />
        <path d="M22 73H98" stroke="url(#tvLogoOrange)" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M31 79.5H89" stroke="url(#tvLogoGold)" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
        <path
          d="M42 88L60 95L78 88"
          stroke="url(#tvLogoOrange)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        />
      </svg>

      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05 }}>
        <span
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: 700,
            fontSize: dimensions.titleSize,
            letterSpacing: '0.02em',
            color: primaryText,
          }}
        >
          Taste<span style={{ color: '#D35400' }}>Ville</span>
        </span>
        {showTagline && (
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: dimensions.tagSize,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: subText,
              marginTop: '0.28rem',
            }}
          >
            Artisanal Kitchen
          </span>
        )}
      </span>
    </span>
  );
}

export default TasteVilleLogo;
