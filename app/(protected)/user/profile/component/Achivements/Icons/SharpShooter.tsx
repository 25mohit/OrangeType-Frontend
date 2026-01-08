import React from 'react'

interface SharpShooterProps {
    className?: string;
}

const SharpShooter = ({ className }: SharpShooterProps) => {
    const id = React.useId()

    return (
        <svg className={className} width="512" height="512" viewBox="0 0 512 512"
            xmlns="http://www.w3.org/2000/svg" role="img">

            <defs>
                <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#071A12" />
                    <stop offset="1" stop-color="#0B1220" />
                </linearGradient>

                <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#86EFAC" />
                    <stop offset="0.5" stop-color="#22C55E" />
                    <stop offset="1" stop-color="#14532D" />
                </linearGradient>

                <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#DCFCE7" />
                    <stop offset="0.55" stop-color="#22C55E" />
                    <stop offset="1" stop-color="#166534" />
                </linearGradient>

                <filter id={`${id}-softShadow`} x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="14" stdDeviation="16"
                        flood-color="#000" flood-opacity="0.40" />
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
                <circle cx="256" cy="256" r="132"
                    fill="#06140E"
                    stroke="#22C55E"
                    stroke-opacity="0.55"
                    stroke-width="8" />

                <circle cx="256" cy="256" r="102"
                    fill="none"
                    stroke="#FFFFFF"
                    stroke-opacity="0.08"
                    stroke-width="2" />

                <circle cx="256" cy="256" r="88"
                    fill="none"
                    stroke="#86EFAC"
                    stroke-opacity="0.22"
                    stroke-width="6" />

                <circle cx="256" cy="256" r="58"
                    fill="none"
                    stroke="#86EFAC"
                    stroke-opacity="0.26"
                    stroke-width="6" />

                <circle cx="256" cy="256" r="28"
                    fill="none"
                    stroke="#86EFAC"
                    stroke-opacity="0.30"
                    stroke-width="6" />

                
                <g stroke="#DCFCE7" stroke-opacity="0.42"
                    stroke-width="6" stroke-linecap="round">
                    <path d="M256 124v46" />
                    <path d="M256 342v46" />
                    <path d="M124 256h46" />
                    <path d="M342 256h46" />
                </g>

                
                <g filter={`url(#${id}-glow)`}>
                    <circle cx="256" cy="256" r="16" fill={`url(#${id}-accent)`} />
                    <circle cx="256" cy="256" r="6" fill="#DCFCE7" />
                </g>
            </g>

            
            <g opacity="0.95" filter={`url(#${id}-glow)`}>
                <path d="M404 330l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"
                    fill="#22C55E" />
                <path d="M112 176l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"
                    fill="#86EFAC" />
            </g>

        </svg>

    )
}

export default SharpShooter