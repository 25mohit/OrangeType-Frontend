import React from 'react'

const SplitToggleIcon = (props: React.SVGProps<SVGSVGElement>) => {
    const { className, onClick, style, ...rest } = props

    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
            className={className}
            onClick={onClick}
            style={style} {...rest} fill="none">
            <rect x="0.5" y="0.5" width="23" height="23" rx="1.5" stroke="#EAE8E4" />
            <rect x="7" y="1" width="1" height="22" fill={`${props?.style?.fill || '#C4C2BD'}`} />
        </svg>
    )
}

export default SplitToggleIcon