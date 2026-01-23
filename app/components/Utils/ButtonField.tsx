'use client'

import React from 'react'

interface ButtonFieldProps {
    label?: string
    onClick?: () => void
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    loading?: boolean
    fullWidth?: boolean
    className?: string
    danger?: boolean
    small?: boolean
    icon?: React.ReactNode
    outlined?: boolean
}

const ButtonField: React.FC<ButtonFieldProps> = ({
    label,
    onClick,
    type = 'button',
    disabled = false,
    loading = false,
    fullWidth = true,
    className = '',
    danger,
    icon,
    small = false,
    outlined = false
}) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={`
        ${small ? 'h-7' : 'h-11'}
        ${small ? 'px-3' : 'px-6'}
        ${small ? 'text-[12px]' : 'text-md'}
        flex items-center justify-center ${label ? 'gap-2' : ''}
        rounded-lg
        ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}
        ${!danger ? outlined ? 'bg-background-black border border-primary text-primary' : 'bg-primary text-white' : 'bg-error text-white'}
        
        font-medium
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
                <>
                    {icon && <span className="flex items-center">{icon}</span>}
                    <span>{label}</span>
                </>

            )}
        </button>
    )
}

export default ButtonField
