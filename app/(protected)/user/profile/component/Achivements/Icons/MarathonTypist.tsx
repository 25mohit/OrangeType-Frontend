import React from 'react'

interface MarathonTypistProps {
    className?: string;
}

const MarathonTypist = ({ className }: MarathonTypistProps) => {
    const id = React.useId()

    return (
        <svg className={className} width="512" height="512" viewBox="0 0 512 512"
  xmlns="http://www.w3.org/2000/svg" role="img">

  <defs>
    <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#06141A"/>
      <stop offset="1" stop-color="#020617"/>
    </linearGradient>

    <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#5EEAD4"/>
      <stop offset="0.5" stop-color="#22D3EE"/>
      <stop offset="1" stop-color="#0369A1"/>
    </linearGradient>

    <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ECFEFF"/>
      <stop offset="0.55" stop-color="#22D3EE"/>
      <stop offset="1" stop-color="#0E7490"/>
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
    <circle cx="256" cy="256" r="132"
      fill="#020617"
      stroke="#22D3EE"
      stroke-opacity="0.45"
      stroke-width="8"/>

    <circle cx="256" cy="256" r="104"
      fill="none"
      stroke="#FFFFFF"
      stroke-opacity="0.08"
      stroke-width="2"/>

    
    <g stroke="#ECFEFF" stroke-opacity="0.35"
      stroke-width="4" stroke-linecap="round">
      <path d="M256 128v24"/>
      <path d="M256 360v24"/>
      <path d="M128 256h24"/>
      <path d="M360 256h24"/>
      <path d="M176 176l14 18"/>
      <path d="M336 176l-14 18"/>
      <path d="M176 336l14-18"/>
      <path d="M336 336l-14-18"/>
    </g>

    
    <g filter={`url(#${id}-glow)`}>
      <circle cx="256" cy="256" r="10" fill="#ECFEFF"/>
      <path d="M256 256v-58"
        stroke={`url(#${id}-accent)`} stroke-width="8" stroke-linecap="round"/>
      <path d="M256 256l48 28"
        stroke="#ECFEFF" stroke-width="6"
        stroke-linecap="round" opacity="0.9"/>
    </g>
  </g>

  
  <g opacity="0.95" filter={`url(#${id}-glow)`}>
    <path d="M402 330l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"
      fill="#22D3EE"/>
    <path d="M114 176l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"
      fill="#5EEAD4"/>
  </g>

</svg>

    )
}

export default MarathonTypist