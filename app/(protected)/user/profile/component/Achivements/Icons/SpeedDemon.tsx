import React from 'react'

interface SpeedDemonProps {
    className?: string;
}

const SpeedDemon = ({ className }: SpeedDemonProps) => {
    const id = React.useId()

    return (
        <svg className={className} width="512" height="512" viewBox="0 0 512 512"
            xmlns="http://www.w3.org/2000/svg" role="img">

            <defs>
                <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#0A0F1E" />
                    <stop offset="1" stop-color="#1F0A12" />
                </linearGradient>

                <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#FCA5A5" />
                    <stop offset="0.5" stop-color="#EF4444" />
                    <stop offset="1" stop-color="#7F1D1D" />
                </linearGradient>

                <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#FEE2E2" />
                    <stop offset="0.55" stop-color="#EF4444" />
                    <stop offset="1" stop-color="#7F1D1D" />
                </linearGradient>

                <filter id={`${id}-softShadow`} x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="14" stdDeviation="16"
                        flood-color="#000" flood-opacity="0.45" />
                </filter>

                <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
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

            <g opacity="0.9">
                <path d="M70 306h132"
                    stroke="#EF4444" stroke-width="12"
                    stroke-linecap="round" opacity="0.4" />
                <path d="M52 338h168"
                    stroke="#F87171" stroke-width="10"
                    stroke-linecap="round" opacity="0.32" />
                <path d="M84 370h118"
                    stroke="#EF4444" stroke-width="8"
                    stroke-linecap="round" opacity="0.24" />
            </g>

            <g>
                <circle cx="256" cy="256" r="122"
                    fill="#12070C"
                    stroke="#EF4444"
                    stroke-opacity="0.55"
                    stroke-width="7" />
                <circle cx="256" cy="256" r="94"
                    fill="none"
                    stroke="#FFFFFF"
                    stroke-opacity="0.08"
                    stroke-width="2" />

                <g stroke="#FEE2E2" stroke-opacity="0.35"
                    stroke-width="4" stroke-linecap="round">
                    <path d="M256 138v20" />
                    <path d="M168 170l12 16" />
                    <path d="M344 170l-12 16" />
                    <path d="M130 244h20" />
                    <path d="M362 244h20" />
                </g>

                <g filter={`url(#${id}-glow)`}>
                    <circle cx="256" cy="256" r="14" fill="#FEE2E2" />
                    <path d="M256 256L368 180"
                        stroke={`url(#${id}-accent)`}
                        stroke-width="12"
                        stroke-linecap="round" />
                    <path d="M256 256L360 186"
                        stroke="#FFFFFF"
                        stroke-opacity="0.22"
                        stroke-width="4"
                        stroke-linecap="round" />
                </g>
            </g>

            <g opacity="0.95" filter={`url(#${id}-glow)`}>
                <path d="M404 330l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"
                    fill="#EF4444" />
                <path d="M116 176l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"
                    fill="#F87171" />
            </g>

        </svg>

    )
}

export default SpeedDemon