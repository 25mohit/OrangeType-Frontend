import React from 'react'

interface AccuracyImproverProps {
    className?: string;
}

const AccuracyImprover = ({ className }: AccuracyImproverProps) => {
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
                    <stop offset="0" stop-color="#86EFAC" />
                    <stop offset="0.5" stop-color="#22C55E" />
                    <stop offset="1" stop-color="#14B8A6" />
                </linearGradient>

                <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#ECFDF5" />
                    <stop offset="0.55" stop-color="#22C55E" />
                    <stop offset="1" stop-color="#0F766E" />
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

                <circle cx="256" cy="256" r="78"
                    fill="none"
                    stroke="#86EFAC"
                    stroke-opacity="0.28"
                    stroke-width="6" />

                <circle cx="256" cy="256" r="48"
                    fill="none"
                    stroke="#86EFAC"
                    stroke-opacity="0.34"
                    stroke-width="6" />

                <g filter={`url(#${id}-glow)`}>
                    <path d="M256 202l24 30h-16v40h-16v-40h-16z"
                        fill={`url(#${id}-accent)`} />
                </g>
            </g>

            <g opacity="0.95" filter={`url(#${id}-glow)`}>
                <path d="M402 330l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"
                    fill="#22C55E" />
                <path d="M114 176l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"
                    fill="#86EFAC" />
            </g>

        </svg>

    )
}

export default AccuracyImprover