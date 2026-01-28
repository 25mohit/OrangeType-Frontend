import React from 'react'

interface ModeExplorerProps {
    className?: string;
}

const ModeExplorer = ({ className }: ModeExplorerProps) => {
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
      <stop offset="0" stopColor="#A78BFA"/>
      <stop offset="0.5" stopColor="#22D3EE"/>
      <stop offset="1" stopColor="#2563EB"/>
    </linearGradient>

    <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#F3E8FF"/>
      <stop offset="0.55" stopColor="#22D3EE"/>
      <stop offset="1" stopColor="#1D4ED8"/>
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
      stroke="#22D3EE"
      strokeOpacity="0.45"
      strokeWidth="8"/>
    <circle cx="256" cy="256" r="104"
      fill="none"
      stroke="#FFFFFF"
      strokeOpacity="0.08"
      strokeWidth="2"/>

    
    <g filter={`url(#${id}-glow)`}>
      <circle cx="256" cy="256" r="46"
        fill="#0B1220"
        stroke="#A78BFA"
        strokeWidth="3"
        opacity="0.95"/>
      <path d="M256 220l18 52-52-18z" fill={`url(#${id}-accent)`}/>
      <circle cx="256" cy="256" r="6" fill="#F8FAFC"/>
    </g>

    
    <g filter={`url(#${id}-glow)`}>
      
      <rect x="150" y="284" width="84" height="70" rx="14"
        fill="#0B1220"
        stroke="#A78BFA"
        strokeOpacity="0.55"
        strokeWidth="3"/>
      <path d="M168 318h48"
        stroke="#C4B5FD"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.9"/>
      <path d="M168 336h34"
        stroke="#C4B5FD"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.7"/>

      
      <rect x="214" y="276" width="84" height="78" rx="14"
        fill="#0B1220"
        stroke="#22D3EE"
        strokeOpacity="0.6"
        strokeWidth="3"/>
      <path d="M232 316h48"
        stroke="#A5F3FC"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.9"/>
      <path d="M232 334h38"
        stroke="#A5F3FC"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.7"/>

      
      <rect x="278" y="284" width="84" height="70" rx="14"
        fill="#0B1220"
        stroke="#2563EB"
        strokeOpacity="0.55"
        strokeWidth="3"/>
      <path d="M296 318h48"
        stroke="#93C5FD"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.9"/>
      <path d="M296 336h30"
        stroke="#93C5FD"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.7"/>
    </g>
  </g>

  
  <g opacity="0.95" filter={`url(#${id}-glow)`}>
    <path d="M402 330l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"
      fill="#22D3EE"/>
    <path d="M114 176l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"
      fill="#A78BFA"/>
  </g>

</svg>

    )
}

export default ModeExplorer