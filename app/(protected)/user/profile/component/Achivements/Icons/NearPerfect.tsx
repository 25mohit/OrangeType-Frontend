import React from 'react'

interface NearPerfectProps {
    className?: string;
}

const NearPerfect = ({ className }: NearPerfectProps) => {
    const id = React.useId()

    return (
        <svg className={className} width="512" height="512" viewBox="0 0 512 512"
  xmlns="http://www.w3.org/2000/svg" role="img">

  <defs>
    <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0B1020"/>
      <stop offset="1" stop-color="#020617"/>
    </linearGradient>

    <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6EE7B7"/>
      <stop offset="0.55" stop-color="#34D399"/>
      <stop offset="1" stop-color="#FACC15"/>
    </linearGradient>

    <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ECFDF5"/>
      <stop offset="0.55" stop-color="#34D399"/>
      <stop offset="1" stop-color="#A16207"/>
    </linearGradient>

    <filter id={`${id}-softShadow`} x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="14" stdDeviation="16"
        flood-color="#000" flood-opacity="0.45"/>
    </filter>

    <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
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
    <circle cx="256" cy="256" r="130"
      fill="#020617"
      stroke="#34D399"
      stroke-opacity="0.45"
      stroke-width="8"/>

    <circle cx="256" cy="256" r="100"
      fill="none"
      stroke="#FFFFFF"
      stroke-opacity="0.08"
      stroke-width="2"/>

    
    <g transform="rotate(45 256 256)">
      <rect x="196" y="196" width="120" height="120" rx="14"
        fill="none"
        stroke="#6EE7B7"
        stroke-opacity="0.35"
        stroke-width="6"/>
    </g>

    
    <circle cx="256" cy="256" r="72"
      fill="none"
      stroke="#6EE7B7"
      stroke-opacity="0.28"
      stroke-width="6"/>

    <circle cx="256" cy="256" r="42"
      fill="none"
      stroke="#6EE7B7"
      stroke-opacity="0.32"
      stroke-width="6"/>

    
    <g filter={`url(#${id}-glow)`}>
      <circle cx="256" cy="256" r="20" fill={`url(#${id}-accent)`}/>
      <circle cx="256" cy="256" r="8" fill="#ECFDF5"/>
    </g>
  </g>

  
  <g opacity="0.95" filter={`url(#${id}-glow)`}>
    <path d="M402 330l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"
      fill="#34D399"/>
    <path d="M114 176l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"
      fill="#6EE7B7"/>
  </g>

</svg>

    )
}

export default NearPerfect