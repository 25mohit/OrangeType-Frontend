import React from 'react'

interface FastFingersProps {
  className?: string;
}

const FastFingers = ({ className }: FastFingersProps) => {
  const id = React.useId()

  return (
    <svg className={className} width="512" height="512" viewBox="0 0 512 512"
      xmlns="http://www.w3.org/2000/svg" role="img">

      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0A0F1E" />
          <stop offset="1" stopColor="#0F172A" />
        </linearGradient>

        <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#C084FC" />
          <stop offset="0.5" stopColor="#A855F7" />
          <stop offset="1" stopColor="#6D28D9" />
        </linearGradient>

        <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9D5FF" />
          <stop offset="0.55" stopColor="#A855F7" />
          <stop offset="1" stopColor="#6D28D9" />
        </linearGradient>

        <filter id={`${id}-softShadow`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="12" stdDeviation="14"
            floodColor="#000" floodOpacity="0.35" />
        </filter>

        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>


      <g filter={`url(#${id}-softShadow)`}>
        <circle cx="256" cy="256" r="220" fill={`url(#${id}-bg)`} />
        <circle cx="256" cy="256" r="220"
          fill="none" stroke={`url(#${id}-ring)`} strokeWidth="18" />
        <circle cx="256" cy="256" r="192"
          fill="none" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="2" />
      </g>


      <g opacity="0.85">
        <path d="M84 276h96" stroke="#C084FC" strokeWidth="10"
          strokeLinecap="round" opacity="0.35" />
        <path d="M70 306h124" stroke="#A855F7" strokeWidth="8"
          strokeLinecap="round" opacity="0.28" />
        <path d="M92 334h88" stroke="#C084FC" strokeWidth="6"
          strokeLinecap="round" opacity="0.22" />
      </g>


      <g>
        <circle cx="256" cy="256" r="118"
          fill="#0A1020"
          stroke="#A855F7"
          strokeOpacity="0.5"
          strokeWidth="6" />

        <circle cx="256" cy="256" r="92"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.08"
          strokeWidth="2" />


        <g stroke="#F3E8FF" strokeOpacity="0.35"
          strokeWidth="4" strokeLinecap="round">
          <path d="M256 138v18" />
          <path d="M176 160l10 14" />
          <path d="M336 160l-10 14" />
          <path d="M138 256h18" />
          <path d="M356 256h18" />
        </g>


        <g filter={`url(#${id}-glow)`}>
          <circle cx="256" cy="256" r="12" fill="#F3E8FF" />
          <path d="M256 256L350 194"
            stroke={`url(#${id}-accent)`} strokeWidth="10" strokeLinecap="round" />
          <path d="M256 256L344 198"
            stroke="#FFFFFF" strokeOpacity="0.22"
            strokeWidth="3" strokeLinecap="round" />
        </g>
      </g>


      <g opacity="0.9" filter={`url(#${id}-glow)`}>
        <path d="M402 326l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"
          fill="#C084FC" />
        <path d="M118 180l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"
          fill="#A855F7" />
      </g>

    </svg>

  )
}

export default FastFingers