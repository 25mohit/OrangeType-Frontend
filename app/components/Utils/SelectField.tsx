import React, { useId } from 'react'

type Option = {
    label: string
    value: string
    disabled?: boolean
    search?: string
}

type SelectFieldProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
    label: string
    options: Option[]
    loading?: boolean
    error?: boolean | string
    small?: boolean
}

const SelectField: React.FC<SelectFieldProps> = ({
    label,
    options,
    className = '',
    disabled,
    loading,
    error,
    small = false,
    ...props
}) => {
    const id = useId()
    const hasError = Boolean(error)

    return (

        <div className={`${small ? 'h-9' : 'h-11'} shadow-lg rounded-lg relative ${className}`}>
            <select
                id={id}
                {...props}
                disabled={disabled || loading}
                className={`
          peer
          w-full h-full
          rounded-lg
          appearance-none
          ${disabled || loading
                        ? 'bg-gray-600 opacity-50 cursor-not-allowed'
                        : 'bg-[#1c1f1d]'
                    }
          px-3
          pr-8
          text-white
          text-sm
          outline-none
          border
          ${hasError
                        ? 'border-error focus:border-error'
                        : 'border-[#3A3F3C] focus:border-orange-500'
                    }
        `}
                onKeyDown={(e) => {
                    const key = e.key.toLowerCase()
                    if (!/^[a-z]$/.test(key)) return

                    const match = options.find(opt =>
                        opt.search?.startsWith(key)
                    )

                    if (match) {
                        ; (e.currentTarget as HTMLSelectElement).value = match.value
                        e.currentTarget.dispatchEvent(
                            new Event('change', { bubbles: true })
                        )
                    }
                }}
            >
                {/* Placeholder option */}
                <option value="" disabled hidden />
                {options.map(opt => (
                    <option
                        key={opt.value}
                        value={opt.value}
                        disabled={opt.disabled}
                        data-search={opt.search}
                        className="bg-[#1c1f1d]"
                    >
                        {opt.label}
                    </option>
                ))}
            </select>

            {/* Floating Label */}
            <label
                htmlFor={id}
                className={`
          absolute
          left-3
          top-2
          -translate-y-1/2
          text-sm
          pointer-events-none
          transition-all
          duration-200
          peer-focus:-top-2
          peer-focus:px-1
          peer-focus:bg-background-black
          peer-focus:-translate-y-0
          peer-not-placeholder-shown:-top-2
          peer-not-placeholder-shown:px-1
          peer-not-placeholder-shown:text-xs
          peer-not-placeholder-shown:-translate-y-0
          ${hasError
                        ? 'text-error peer-focus:text-error'
                        : 'text-secondary peer-focus:text-primary'
                    }
        `}
            >
                {label}
            </label>

            {/* Dropdown Arrow */}
            <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                ▼
            </span>

            {/* Loader */}
            {loading && (
                <span className="absolute right-8 top-1/2 -translate-y-1/2">
                    <span className="h-4 w-4 rounded-full border-2 border-gray-700 border-t-primary animate-spin" />
                </span>
            )}
        </div>
    )
}

export default SelectField
