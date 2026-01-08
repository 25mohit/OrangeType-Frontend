import React from 'react'

interface CommunityTypistProps {
    className?: string;
}

const CommunityTypist = ({ className }: CommunityTypistProps) => {
    const id = React.useId()

    return (
        <svg className={className} width="512" height="512" viewBox="0 0 512 512"
  xmlns="http://www.w3.org/2000/svg" role="img">

  <defs>
    <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0B1220"/>
      <stop offset="1" stop-color="#020617"/>
    </linearGradient>

    <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#67E8F9"/>
      <stop offset="0.5" stop-color="#38BDF8"/>
      <stop offset="1" stop-color="#2563EB"/>
    </linearGradient>

    <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ECFEFF"/>
      <stop offset="0.55" stop-color="#38BDF8"/>
      <stop offset="1" stop-color="#1D4ED8"/>
    </linearGradient>

    <filter id={`${id}-softShadow`} x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="14" stdDeviation="16"
        flood-color="#000" flood-opacity="0.45"/>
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
      fill="none" stroke={`url(#${id}-ring)`} stroke-width="18"/>
    <circle cx="256" cy="256" r="192"
      fill="none" stroke="#FFFFFF" stroke-opacity="0.08" stroke-width="2"/>
  </g>

  
  <g>
    
    <rect x="148" y="184" width="216" height="144" rx="20"
      fill="#020617"
      stroke="#38BDF8"
      stroke-opacity="0.5"
      stroke-width="8"/>

    <rect x="168" y="204" width="176" height="104" rx="16"
      fill="#0B1220"
      stroke="#FFFFFF"
      stroke-opacity="0.08"
      stroke-width="2"/>

    
    <g filter={`url(#${id}-glow)`}>
      <circle cx="220" cy="244" r="16" fill="#7DD3FC"/>
      <rect x="200" y="266" width="40" height="24"
        rx="12" fill="#38BDF8"/>
    </g>

    
    <rect x="252" y="236" width="72" height="8"
      rx="4" fill="#CFFAFE" opacity="0.9"/>
    <rect x="252" y="252" width="56" height="8"
      rx="4" fill="#A5F3FC" opacity="0.8"/>
    <rect x="252" y="268" width="64" height="8"
      rx="4" fill="#67E8F9" opacity="0.7"/>

    
    <g filter={`url(#${id}-glow)`}>
      <circle cx="312" cy="200" r="24"
        fill="#0B1220" stroke="#38BDF8" stroke-width="3"/>
      <path d="M312 188v24M312 188l-8 8M312 188l8 8"
        fill="none" stroke={`url(#${id}-accent)`}
        stroke-width="6" stroke-linecap="round"
        stroke-linejoin="round"/>
    </g>

    
    <g filter={`url(#${id}-glow)`}>
      <circle cx="180" cy="212" r="5" fill="#67E8F9"/>
      <circle cx="332" cy="276" r="5" fill="#38BDF8"/>
      <circle cx="300" cy="324" r="5" fill="#7DD3FC"/>
      <path d="M180 212l132 28M300 324l-44-40"
        stroke="#67E8F9" stroke-opacity="0.4"
        stroke-width="2"/>
    </g>
  </g>

  
  <g opacity="0.95" filter={`url(#${id}-glow)`}>
    <path d="M402 330l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"
      fill="#38BDF8"/>
    <path d="M114 176l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"
      fill="#67E8F9"/>
  </g>

</svg>

    )
}

export default CommunityTypist