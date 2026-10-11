import React, { useId } from 'react'

type TextareaFieldProps = {
    label: string
    value?: string
    onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
    className?: string
    disabled?: boolean
    rows?: number
    maxLength?: number
    error?: boolean | string

}

const TextareaField: React.FC<TextareaFieldProps> = ({
    label,
    value,
    onChange,
    className = '',
    disabled,
    rows = 3,
    maxLength,
    error
}) => {
    const id = useId()
    const hasError = Boolean(error)

    return (
        <div id={id} className={`shadow-lg rounded-lg relative ${className}`}>
            <textarea
                id={id}
                value={value}
                onChange={onChange}
                disabled={disabled}
                placeholder=" "
                rows={rows}
                maxLength={maxLength}
                className={`
          peer
          w-full h-full
          resize-none
          rounded-lg
          ${disabled ? 'bg-gray-600 opacity-50 cursor-not-allowed' : 'bg-[#1c1f1d]'}
          px-3 pt-4 pb-2
          text-white
          text-sm
          outline-none 
          pb-10
          border
          focus:border-orange-500
          ${hasError
                        ? 'border-error focus:border-error'
                        : 'border-[#3A3F3C] focus:border-orange-500'
                    }
        `}
            />

            <label
                htmlFor={id}
                className={`
          absolute
          left-3
          top-3
          ${disabled ? 'text-gray-500' : 'text-secondary'}
          text-sm
          pointer-events-none
          transition-all
          duration-200
          peer-focus:-top-2
          peer-focus:px-1
          peer-focus:bg-[#1c1f1d]
          peer-focus:text-xs
          peer-focus:text-orange-500
          peer-focus:-translate-y-0
          peer-not-placeholder-shown:-top-2
          peer-not-placeholder-shown:px-1
          peer-not-placeholder-shown:text-xs
          peer-not-placeholder-shown:-translate-y-0
        `}
            >
                {label}
            </label>
        </div>
    )
}

export default TextareaField
