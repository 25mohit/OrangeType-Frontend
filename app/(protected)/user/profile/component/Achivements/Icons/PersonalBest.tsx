import React from 'react'

interface PersonalBestProps {
    className?: string;
}

const PersonalBest = ({ className }: PersonalBestProps) => {
    const id = React.useId()

    return (
        <svg className={className} width="512" height="512" viewBox="0 0 512 512"
            xmlns="http://www.w3.org/2000/svg" role="img">

            <defs>
                <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#0B1220" />
                    <stop offset="1" stop-color="#020617" />
                </linearGradient>

                <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#FACC15" />
                    <stop offset="0.5" stop-color="#22C55E" />
                    <stop offset="1" stop-color="#065F46" />
                </linearGradient>

                <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#FEFCE8" />
                    <stop offset="0.55" stop-color="#22C55E" />
                    <stop offset="1" stop-color="#166534" />
                </linearGradient>

                <filter id={`${id}-softShadow`} x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="14" stdDeviation="16"
                        flood-color="#000" flood-opacity="0.45" />
                </filter>

                <filter id={`${id}-glow`} x="-55%" y="-55%" width="210%" height="210%">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            
            <g filter={`url(#${id}-softShadow)`}>
                <circle cx="256" cy="256" r="220" fill={`url(#${id}-bg)`} />
                <circle cx="256" cy="256" r="220"
                    fill="none" stroke={`url(#${id}-ring)`} stroke-width="18" />
                <circle cx="256" cy="256" r="192"
                    fill="none" stroke="#FFFFFF" stroke-opacity="0.08" stroke-width="2" />
            </g>

            
            <g>
                <circle cx="256" cy="256" r="132"
                    fill="#020617"
                    stroke="#22C55E"
                    stroke-opacity="0.45"
                    stroke-width="8" />

                <circle cx="256" cy="256" r="104"
                    fill="none"
                    stroke="#FFFFFF"
                    stroke-opacity="0.08"
                    stroke-width="2" />

                
                <g filter={`url(#${id}-glow)`}>
                    <rect x="198" y="292" width="20" height="44" rx="4" fill="#86EFAC" />
                    <rect x="230" y="272" width="20" height="64" rx="4" fill="#4ADE80" />
                    <rect x="262" y="250" width="20" height="86" rx="4" fill="#22C55E" />
                    <rect x="294" y="228" width="20" height="108" rx="4" fill="#16A34A" />
                </g>

                
                <g filter={`url(#${id}-glow)`}>
                    <path d="M256 202l22 28h-16v36h-12v-36h-16z"
                        fill={`url(#${id}-accent)`} />
                </g>
            </g>

            
            <g opacity="0.95" filter={`url(#${id}-glow)`}>
                <path d="M402 330l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"
                    fill="#22C55E" />
                <path d="M114 176l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"
                    fill="#FACC15" />
            </g>

        </svg>

    )
}

export default PersonalBest