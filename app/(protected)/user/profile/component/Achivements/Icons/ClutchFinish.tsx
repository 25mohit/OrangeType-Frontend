import React from 'react'

interface ClutchFinishProps {
    className?: string;
}

const ClutchFinish = ({ className }: ClutchFinishProps) => {
    const id = React.useId()

    return (
        <svg className={className} width="512" height="512" viewBox="0 0 512 512"
  xmlns="http://www.w3.org/2000/svg" role="img">

  <defs>
    <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#0B1220"/>
      <stop offset="1" stopColor="#020617"/>
    </linearGradient>

    <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#FDE68A"/>
      <stop offset="0.5" stopColor="#F97316"/>
      <stop offset="1" stopColor="#DC2626"/>
    </linearGradient>

    <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#FFF7ED"/>
      <stop offset="0.55" stopColor="#F97316"/>
      <stop offset="1" stopColor="#B91C1C"/>
    </linearGradient>

    <filter id={`${id}-softShadow`} x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="14" stdDeviation="16"
        floodColor="#000" floodOpacity="0.45"/>
    </filter>

    <filter id={`${id}-glow`} x="-55%" y="-55%" width="210%" height="210%">
      <feGaussianBlur stdDeviation="8" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  
  <g filter={`url(#${id}-softShadow)`}>
    <circle cx="256" cy="256" r="220" fill={`url(#${id}-bg)`}/>
    <circle cx="256" cy="256" r="220"
      fill="none" stroke={`url(#${id}-ring)`} strokeWidth="18"/>
    <circle cx="256" cy="256" r="192"
      fill="none" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="2"/>
  </g>

  
  <g>
    <circle cx="256" cy="256" r="132"
      fill="#020617"
      stroke="#F97316"
      strokeOpacity="0.45"
      strokeWidth="8"/>

    <circle cx="256" cy="256" r="104"
      fill="none"
      stroke="#FFFFFF"
      strokeOpacity="0.08"
      strokeWidth="2"/>

    
    <path d="M256 124
             A132 132 0 0 1 388 256"
      fill="none"
      stroke="#F97316"
      strokeWidth="10"
      strokeLinecap="round"/>

    
    <g stroke="#FFF7ED" strokeOpacity="0.35"
      strokeWidth="4" strokeLinecap="round">
      <path d="M256 124v22"/>
      <path d="M378 256h22"/>
      <path d="M256 388v-22"/>
    </g>

    
    <g filter={`url(#${id}-glow)`}>
      <path d="M216 294l40-54 40 54h-26v44h-28v-44z"
        fill={`url(#${id}-accent)`}/>
    </g>
  </g>

  
  <g opacity="0.95" filter={`url(#${id}-glow)`}>
    <path d="M402 330l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"
      fill="#F97316"/>
    <path d="M114 176l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"
      fill="#FDE68A"/>
  </g>

</svg>

    )
}

export default ClutchFinish