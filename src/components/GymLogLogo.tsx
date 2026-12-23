import { useId } from 'react';

interface GymLogLogoProps {
  className?: string;
}

export function GymLogLogo({ className = 'w-8 h-8' }: GymLogLogoProps) {
  const uid = useId();
  const clipId = `${uid}-tile`;
  const gradId = `${uid}-lime`;
  const gridId = `${uid}-grid`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      className={className}
      aria-label="GymLog logo"
    >
      <defs>
        <clipPath id={clipId}>
          <rect width="128" height="128" rx="28" />
        </clipPath>
        <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1="-4.5" y1="0" x2="4.5" y2="0">
          <stop offset="0%" stopColor="#D9F99D" />
          <stop offset="55%" stopColor="#A3E635" />
          <stop offset="100%" stopColor="#65A30D" />
        </linearGradient>
        <pattern
          id={gridId}
          width="9.6"
          height="9.6"
          patternUnits="userSpaceOnUse"
          patternTransform="translate(64 64) rotate(-45) translate(4.8 4.8)"
        >
          <path
            d="M 9.6 0 L 0 0 0 9.6"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.09"
            strokeWidth="0.7"
          />
        </pattern>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <rect width="128" height="128" fill="#09090B" />
        <rect width="128" height="128" fill={`url(#${gridId})`} />
        <g transform="translate(64 64) rotate(-45) scale(9.6)" fill={`url(#${gradId})`}>
          <rect x="-4.5" y="-1.5" width="1" height="3" />
          <path d="M -2.5 -2.5 H -1.5 V -0.5 H 1.5 V -2.5 H 2.5 V 2.5 H 1.5 V 0.5 H -1.5 V 2.5 H -2.5 Z" />
          <rect x="3.5" y="-1.5" width="1" height="3" />
        </g>
      </g>
    </svg>
  );
}
