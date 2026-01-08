import React from 'react'

interface UnstoppableProps {
    className?: string;
}

const Unstoppable = ({ className }: UnstoppableProps) => {
    const id = React.useId()

    return (
        <svg className={className} width="512" height="512" viewBox="0 0 512 512"
            xmlns="http://www.w3.org/2000/svg" role="img">

            <defs>
                <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#160A0A" />
                    <stop offset="1" stop-color="#020617" />
                </linearGradient>

                <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#F97316" />
                    <stop offset="0.5" stop-color="#EF4444" />
                    <stop offset="1" stop-color="#7F1D1D" />
                </linearGradient>

                <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#FFF7ED" />
                    <stop offset="0.55" stop-color="#FB923C" />
                    <stop offset="1" stop-color="#C2410C" />
                </linearGradient>

                <filter id={`${id}-softShadow`} x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="16" stdDeviation="18"
                        flood-color="#000" flood-opacity="0.5" />
                </filter>

                <filter id={`${id}-glow`} x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="10" result="blur" />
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
                <circle cx="256" cy="256" r="136"
                    fill="#020617"
                    stroke="#EF4444"
                    stroke-opacity="0.45"
                    stroke-width="9" />

                <circle cx="256" cy="256" r="108"
                    fill="none"
                    stroke="#FFFFFF"
                    stroke-opacity="0.08"
                    stroke-width="2" />

                
                <g filter={`url(#${id}-glow)`}>
                    <path d="M230 182c18 32-6 48 4 78
               8 24 30 28 30 56
               0 26-22 46-46 46
               s-46-20-46-46
               c0-36 34-52 20-96
               14 12 18 22 38-38z"
                        fill={`url(#${id}-accent)`} />

                    <path d="M282 182c18 32-6 48 4 78
               8 24 30 28 30 56
               0 26-22 46-46 46
               s-46-20-46-46
               c0-36 34-52 20-96
               14 12 18 22 38-38z"
                        fill={`url(#${id}-accent)`} />

                    <path d="M256 214c12 20-6 30-2 48
               4 16 18 18 18 34
               0 14-12 24-28 24
               s-28-10-28-24
               c0-22 22-32 16-58
               8 6 10 12 24-24z"
                        fill="#FFF7ED" opacity="0.9" />
                </g>
            </g>

            
            <g opacity="0.95" filter={`url(#${id}-glow)`}>
                <path d="M404 330l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"
                    fill="#EF4444" />
                <path d="M114 176l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"
                    fill="#FB923C" />
            </g>

        </svg>

    )
}

export default Unstoppable