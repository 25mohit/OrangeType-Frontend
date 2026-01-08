import React from 'react'

interface StreakMasterProps {
    className?: string;
}

const StreakMaster = ({ className }: StreakMasterProps) => {
    const id = React.useId()

    return (
        <svg className={className} width="512" height="512" viewBox="0 0 512 512"
            xmlns="http://www.w3.org/2000/svg" role="img">

            <defs>
                <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#120A1F" />
                    <stop offset="1" stop-color="#020617" />
                </linearGradient>

                <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#C084FC" />
                    <stop offset="0.5" stop-color="#F59E0B" />
                    <stop offset="1" stop-color="#7C2D12" />
                </linearGradient>

                <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#FEF3C7" />
                    <stop offset="0.55" stop-color="#F59E0B" />
                    <stop offset="1" stop-color="#B45309" />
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
                    stroke="#F59E0B"
                    stroke-opacity="0.45"
                    stroke-width="8" />

                <circle cx="256" cy="256" r="104"
                    fill="none"
                    stroke="#FFFFFF"
                    stroke-opacity="0.08"
                    stroke-width="2" />

                
                <g filter={`url(#${id}-glow)`}>
                    <path d="M256 168c24 36-10 48-2 80
               6 24 32 28 32 56
               0 26-22 46-50 46
               s-50-20-50-46
               c0-36 42-52 28-98
               16 14 22 26 42-38z"
                        fill={`url(#${id}-accent)`} />

                    <path d="M256 208c10 18-6 28-2 46
               4 14 18 18 18 34
               0 14-12 24-28 24
               s-28-10-28-24
               c0-22 22-32 16-60
               8 6 10 12 24-20z"
                        fill="#FEF3C7" opacity="0.95" />
                </g>
            </g>

            
            <g opacity="0.95" filter={`url(#${id}-glow)`}>
                <path d="M402 330l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"
                    fill="#F59E0B" />
                <path d="M114 176l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"
                    fill="#FCD34D" />
            </g>

        </svg>

    )
}

export default StreakMaster