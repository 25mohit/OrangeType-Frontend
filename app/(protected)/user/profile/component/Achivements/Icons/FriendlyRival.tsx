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
                    <stop offset="0" stop-color="#0B1220" />
                    <stop offset="1" stop-color="#020617" />
                </linearGradient>

                <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#C084FC" />
                    <stop offset="0.5" stop-color="#6366F1" />
                    <stop offset="1" stop-color="#2563EB" />
                </linearGradient>

                <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#F3E8FF" />
                    <stop offset="0.55" stop-color="#818CF8" />
                    <stop offset="1" stop-color="#1D4ED8" />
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
                    stroke="#818CF8"
                    stroke-opacity="0.45"
                    stroke-width="8" />

                <circle cx="256" cy="256" r="104"
                    fill="none"
                    stroke="#FFFFFF"
                    stroke-opacity="0.08"
                    stroke-width="2" />

                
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
                        stroke-width="3" />
                </g>

                
                <g filter={`url(#${id}-glow)`}>
                    <path d="M216 318c14 0 22 14 40 14s26-14 40-14"
                        fill="none"
                        stroke={`url(#${id}-accent)`}
                        stroke-width="10"
                        stroke-linecap="round" />
                    <path d="M226 318l10 10M276 318l-10 10"
                        stroke="#FFFFFF"
                        stroke-opacity="0.4"
                        stroke-width="4"
                        stroke-linecap="round" />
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