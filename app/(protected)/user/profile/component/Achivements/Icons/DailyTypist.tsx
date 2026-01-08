import React from 'react'

interface DailyTypistProps {
    className?: string;
}

const DailyTypist = ({ className }: DailyTypistProps) => {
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
                    <stop offset="0" stop-color="#93C5FD" />
                    <stop offset="0.5" stop-color="#3B82F6" />
                    <stop offset="1" stop-color="#1E40AF" />
                </linearGradient>

                <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#E0F2FE" />
                    <stop offset="0.55" stop-color="#60A5FA" />
                    <stop offset="1" stop-color="#1D4ED8" />
                </linearGradient>

                <filter id={`${id}-softShadow`} x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="12" stdDeviation="14"
                        flood-color="#000" flood-opacity="0.35" />
                </filter>

                <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="7" result="blur" />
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
                
                <rect x="152" y="176" width="208" height="160" rx="18"
                    fill="#020617"
                    stroke="#3B82F6"
                    stroke-opacity="0.5"
                    stroke-width="6" />

                
                <rect x="152" y="176" width="208" height="44" rx="18"
                    fill="#1E40AF" />
                <rect x="152" y="198" width="208" height="22"
                    fill="#1E40AF" />

                
                <circle cx="200" cy="176" r="6" fill="#E0F2FE" />
                <circle cx="256" cy="176" r="6" fill="#E0F2FE" />
                <circle cx="312" cy="176" r="6" fill="#E0F2FE" />

                
                <g filter={`url(#${id}-glow)`}>
                    <rect x="216" y="240" width="80" height="72" rx="14"
                        fill="#0B1220"
                        stroke="#60A5FA"
                        stroke-width="3" />
                </g>

                
                <g filter={`url(#${id}-glow)`}>
                    <circle cx="256" cy="316" r="22" fill="#22C55E" />
                    <path d="M246 316l7 7 15-16"
                        fill="none"
                        stroke="#FFFFFF"
                        stroke-width="6"
                        stroke-linecap="round"
                        stroke-linejoin="round" />
                </g>
            </g>

            
            <g opacity="0.9" filter={`url(#${id}-glow)`}>
                <path d="M402 330l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"
                    fill="#60A5FA" />
                <path d="M114 176l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"
                    fill="#93C5FD" />
            </g>

        </svg>

    )
}

export default DailyTypist