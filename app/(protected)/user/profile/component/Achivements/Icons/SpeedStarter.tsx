import React from 'react'

interface SpeedStarterProps {
    className?: string;
}

const SpeedStarter = ({ className }: SpeedStarterProps) => {
    const id = React.useId()

    return (
        <svg className={className} width="512" height="512" viewBox="0 0 512 512" aria-label="Speed Starter"
            xmlns="http://www.w3.org/2000/svg" role="img">

            <defs>
                <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#0B1220" />
                    <stop offset="1" stop-color="#111827" />
                </linearGradient>

                <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#7DD3FC" />
                    <stop offset="0.5" stop-color="#38BDF8" />
                    <stop offset="1" stop-color="#2563EB" />
                </linearGradient>

                <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#A5F3FC" />
                    <stop offset="0.55" stop-color="#38BDF8" />
                    <stop offset="1" stop-color="#1D4ED8" />
                </linearGradient>

                <filter id={`${id}-softShadow`} x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="12" stdDeviation="14"
                        flood-color="#000" flood-opacity="0.35" />
                </filter>

                <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="6" result="blur" />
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


            <g opacity="0.9">
                <path d="M98 270h78" stroke="#38BDF8" stroke-width="10"
                    stroke-linecap="round" opacity="0.35" />
                <path d="M86 300h102" stroke="#7DD3FC" stroke-width="8"
                    stroke-linecap="round" opacity="0.28" />
                <path d="M104 330h70" stroke="#38BDF8" stroke-width="6"
                    stroke-linecap="round" opacity="0.22" />
            </g>


            <g>
                <circle cx="256" cy="256" r="118"
                    fill="#0A1020"
                    stroke="#38BDF8"
                    stroke-opacity="0.45"
                    stroke-width="6" />

                <circle cx="256" cy="256" r="92"
                    fill="none"
                    stroke="#FFFFFF"
                    stroke-opacity="0.08"
                    stroke-width="2" />


                <g stroke="#E0F2FE" stroke-opacity="0.35"
                    stroke-width="4" stroke-linecap="round">
                    <path d="M256 138v18" />
                    <path d="M178 160l10 14" />
                    <path d="M334 160l-10 14" />
                    <path d="M140 256h18" />
                    <path d="M354 256h18" />
                </g>


                <g filter={`url(#${id}-glow)`}>
                    <circle cx="256" cy="256" r="12" fill="#E0F2FE" />
                    <path d="M256 256L336 208"
                        stroke={`url(#${id}-accent)`} stroke-width="10" stroke-linecap="round" />
                    <path d="M256 256L330 212"
                        stroke="#FFFFFF" stroke-opacity="0.22"
                        stroke-width="3" stroke-linecap="round" />
                </g>
            </g>


            <g opacity="0.9" filter={`url(#${id}-glow)`}>
                <path d="M400 330l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"
                    fill="#7DD3FC" />
                <path d="M120 184l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"
                    fill="#38BDF8" />
            </g>

        </svg>

    )
}

export default SpeedStarter