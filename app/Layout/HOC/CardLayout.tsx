import React, { ReactNode } from 'react'

interface CardLayoutInterface {
    children: ReactNode;
    className?: string
}

const CardLayout: React.FC<CardLayoutInterface> = ({ children, className }) => {
    return (
        <div className={`rounded-[8px] bg-surface ${className}`}>{children}</div>
    )
}

export default CardLayout