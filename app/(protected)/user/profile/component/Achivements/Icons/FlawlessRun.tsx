import React from 'react'

interface FlawlessRunProps {
    className?: string;
}

const FlawlessRun = ({ className }: FlawlessRunProps) => {
    const id = React.useId()

    return (
        <svg className={className} width="512" height="512" viewBox="0 0 512 512"
            xmlns="http://www.w3.org/2000/svg" role="img">

            <defs>
                <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#050816" />
                    <stop offset="1" stop-color="#020617" />
                </linearGradient>

                <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#E5E7EB" />
                    <stop offset="0.5" stop-color="#A5B4FC" />
                    <stop offset="1" stop-color="#60A5FA" />
                </linearGradient>

                <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#FFFFFF" />
                    <stop offset="0.55" stop-color="#A5B4FC" />
                    <stop offset="1" stop-color="#2563EB" />
                </linearGradient>

                <filter id={`${id}-softShadow`} x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="14" stdDeviation="16"
                        flood-color="#000" flood-opacity="0.45" />
                </filter>

                <filter id={`${id}-glow`} x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="9" result="blur" />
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
                    stroke="#A5B4FC"
                    stroke-opacity="0.45"
                    stroke-width="8" />

                <circle cx="256" cy="256" r="104"
                    fill="none"
                    stroke="#FFFFFF"
                    stroke-opacity="0.08"
                    stroke-width="2" />

                
                <g filter={`url(#${id}-glow)`}>
                    <path d="M196 228l24 22 36-44 36 44 36-44 24 22v38
               c0 10-8 18-18 18H214
               c-10 0-18-8-18-18z"
                        fill={`url(#${id}-accent)`} />
                    <rect x="204" y="278" width="104" height="16"
                        rx="8" fill="#E0E7FF" opacity="0.95" />
                    <circle cx="220" cy="228" r="6" fill="#FFFFFF" opacity="0.9" />
                    <circle cx="256" cy="206" r="7" fill="#FFFFFF" opacity="0.9" />
                    <circle cx="292" cy="228" r="6" fill="#FFFFFF" opacity="0.9" />
                </g>

                
                <g filter={`url(#${id}-glow)`}>
                    <circle cx="256" cy="328" r="34"
                        fill="#0B1220"
                        stroke="#A5B4FC"
                        stroke-width="3"
                        opacity="0.98" />
                    <path d="M244 328l10 10 22-24"
                        fill="none"
                        stroke="#FFFFFF"
                        stroke-width="8"
                        stroke-linecap="round"
                        stroke-linejoin="round" />
                </g>
            </g>

            
            <g opacity="0.95" filter={`url(#${id}-glow)`}>
                <path d="M402 330l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"
                    fill="#A5B4FC" />
                <path d="M114 176l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"
                    fill="#60A5FA" />
            </g>

        </svg>

    )
}

export default FlawlessRun