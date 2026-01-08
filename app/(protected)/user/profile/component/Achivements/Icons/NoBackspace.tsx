import React from 'react'

interface NoBackspaceProps {
    className?: string;
}

const NoBackspace = ({ className }: NoBackspaceProps) => {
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
      <stop offset="0" stop-color="#A5B4FC"/>
      <stop offset="0.5" stop-color="#6366F1"/>
      <stop offset="1" stop-color="#312E81"/>
    </linearGradient>

    <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#EEF2FF"/>
      <stop offset="0.55" stop-color="#6366F1"/>
      <stop offset="1" stop-color="#4338CA"/>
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
    
    <rect x="134" y="178" width="244" height="156" rx="22"
      fill="#020617"
      stroke="#6366F1"
      stroke-opacity="0.5"
      stroke-width="8"/>

    <rect x="154" y="198" width="204" height="116" rx="18"
      fill="#0B1220"
      stroke="#FFFFFF"
      stroke-opacity="0.08"
      stroke-width="2"/>

    
    <g filter={`url(#${id}-glow)`}>
      <path d="M212 270h92c10 0 18 8 18 18s-8 18-18 18h-92l-26-18z"
        fill={`url(#${id}-accent)`}/>
      <path d="M212 270h92c10 0 18 8 18 18s-8 18-18 18h-92l-26-18z"
        fill="#FFFFFF" opacity="0.08"/>
      <path d="M270 278l26 26M296 278l-26 26"
        stroke="#0B1220"
        stroke-width="8"
        stroke-linecap="round"
        opacity="0.9"/>
    </g>

    
    <g filter={`url(#${id}-glow)`}>
      <circle cx="330" cy="190" r="34"
        fill="#0B1220"
        opacity="0.92"
        stroke="#A5B4FC"
        stroke-width="4"/>
      <path d="M312 208l36-36"
        stroke="#EF4444"
        stroke-width="8"
        stroke-linecap="round"/>
      <circle cx="330" cy="190" r="18"
        fill="none"
        stroke="#A5B4FC"
        stroke-width="3"
        opacity="0.9"/>
    </g>
  </g>

  
  <g opacity="0.95" filter={`url(#${id}-glow)`}>
    <path d="M402 330l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"
      fill="#6366F1"/>
    <path d="M114 176l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"
      fill="#A5B4FC"/>
  </g>

</svg>

    )
}

export default NoBackspace