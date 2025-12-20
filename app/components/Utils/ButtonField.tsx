'use client'

import React from 'react'

interface ButtonFieldProps {
    label: string
    onClick?: () => void
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    loading?: boolean
    fullWidth?: boolean
    className?: string
    danger?: boolean
}

const ButtonField: React.FC<ButtonFieldProps> = ({
    label,
    onClick,
    type = 'button',
    disabled = false,
    loading = false,
    fullWidth = true,
    className = '',
    danger
}) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={`
        h-11
        px-6
        flex items-center justify-center gap-2
        rounded-[8px]
        cursor-pointer
        ${ !danger ? 'bg-primary' : 'bg-error'}
        text-white
        font-[500]
        shadow-lg
        transition-all duration-200
        ${disabled || loading
                    ? 'opacity-60 cursor-not-allowed'
                    : 'hover:opacity-90 active:scale-[0.98]'
                }
        ${className}
      `}
        >
            {loading ? (
                <span className="flex items-center gap-2">
                    <span className="h-4 w-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
                </span>
            ) : (
                label
            )}
        </button>
    )
}

export default ButtonField
