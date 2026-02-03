import React from 'react'

interface FriendlyRivalProps {
    className?: string;
}

const FriendlyRival = ({ className }: FriendlyRivalProps) => {
    const id = React.useId()

    return (
        <svg className={className} width="512" height="512" viewBox="0 0 512 512"
            xmlns="http://www.w3.org/2000/svg" role="img">

            <defs>
                <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#0B1220" />
                    <stop offset="1" stopColor="#020617" />
                </linearGradient>

                <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#C084FC" />
                    <stop offset="0.5" stopColor="#6366F1" />
                    <stop offset="1" stopColor="#2563EB" />
                </linearGradient>

                <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#F3E8FF" />
                    <stop offset="0.55" stopColor="#818CF8" />
                    <stop offset="1" stopColor="#1D4ED8" />
                </linearGradient>

                <filter id={`${id}-softShadow`} x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="14" stdDeviation="16"
                        floodColor="#000" floodOpacity="0.45" />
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
                    fill="none" stroke={`url(#${id}-ring)`} strokeWidth="18" />
                <circle cx="256" cy="256" r="192"
                    fill="none" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="2" />
            </g>

            
            <g>
                <circle cx="256" cy="256" r="132"
                    fill="#020617"
                    stroke="#818CF8"
                    strokeOpacity="0.45"
                    strokeWidth="8" />

                <circle cx="256" cy="256" r="104"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeOpacity="0.08"
                    strokeWidth="2" />

                
                <g filter={`url(#${id}-glow)`}>
                    <circle cx="216" cy="248" r="22" fill="#A5B4FC" />
                    <rect x="188" y="278" width="56" height="40"
                        rx="18" fill="#6366F1" />
                </g>

                
                <g filter={`url(#${id}-glow)`}>
                    <circle cx="296" cy="248" r="22" fill="#93C5FD" />
                    <rect x="268" y="278" width="56" height="40"
                        rx="18" fill="#3B82F6" />
                </g>

                
                <g filter={`url(#${id}-glow)`}>
                    <circle cx="256" cy="274" r="24"
                        fill="#0B1220"
                        stroke="#C7D2FE"
                        strokeWidth="3" />
                </g>

                
                <g filter={`url(#${id}-glow)`}>
                    <path d="M216 318c14 0 22 14 40 14s26-14 40-14"
                        fill="none"
                        stroke={`url(#${id}-accent)`}
                        strokeWidth="10"
                        strokeLinecap="round" />
                    <path d="M226 318l10 10M276 318l-10 10"
                        stroke="#FFFFFF"
                        strokeOpacity="0.4"
                        strokeWidth="4"
                        strokeLinecap="round" />
                </g>
            </g>

            
            <g opacity="0.95" filter={`url(#${id}-glow)`}>
                <path d="M402 330l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"
                    fill="#818CF8" />
                <path d="M114 176l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"
                    fill="#93C5FD" />
            </g>

        </svg>

    )
}

export default FriendlyRival