import React from 'react'

interface LightningTypistProps {
    className?: string;
}

const LightningTypist = ({ className }: LightningTypistProps) => {
    const id = React.useId()

    return (
        <svg className={className} width="512" height="512" viewBox="0 0 512 512"
            xmlns="http://www.w3.org/2000/svg" role="img">

            <defs>
                <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#020617" />
                    <stop offset="1" stop-color="#0B1220" />
                </linearGradient>

                <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#67E8F9" />
                    <stop offset="0.5" stop-color="#22D3EE" />
                    <stop offset="1" stop-color="#0EA5E9" />
                </linearGradient>

                <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#E0F2FE" />
                    <stop offset="0.55" stop-color="#22D3EE" />
                    <stop offset="1" stop-color="#0369A1" />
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
                <path d="M64 282h160" stroke="#22D3EE" stroke-width="12"
                    stroke-linecap="round" opacity="0.35" />
                <path d="M48 314h200" stroke="#67E8F9" stroke-width="10"
                    stroke-linecap="round" opacity="0.28" />
                <path d="M86 346h140" stroke="#22D3EE" stroke-width="8"
                    stroke-linecap="round" opacity="0.22" />
            </g>

            
            <g>
                <circle cx="256" cy="256" r="126"
                    fill="#020617"
                    stroke="#22D3EE"
                    stroke-opacity="0.6"
                    stroke-width="8" />

                <circle cx="256" cy="256" r="96"
                    fill="none"
                    stroke="#FFFFFF"
                    stroke-opacity="0.08"
                    stroke-width="2" />

                
                <g stroke="#E0F2FE" stroke-opacity="0.35"
                    stroke-width="4" stroke-linecap="round">
                    <path d="M256 138v22" />
                    <path d="M164 174l14 18" />
                    <path d="M348 174l-14 18" />
                    <path d="M122 256h22" />
                    <path d="M368 256h22" />
                </g>

                
                <g filter={`url(#${id}-glow)`}>
                    <circle cx="256" cy="256" r="14" fill="#E0F2FE" />
                    <path d="M262 192l-30 54h26l-20 70 54-92h-28z"
                        fill={`url(#${id}-accent)`} />
                </g>
            </g>

            
            <g opacity="0.95" filter={`url(#${id}-glow)`}>
                <path d="M402 330l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"
                    fill="#22D3EE" />
                <path d="M114 174l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"
                    fill="#67E8F9" />
            </g>

        </svg>

    )
}

export default LightningTypist