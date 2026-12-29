import React, { useEffect, useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

type UsernameInputFieldProps = {
    label: string
    value?: string
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
    type?: React.HTMLInputTypeAttribute
    className?: string,
    disabled?: boolean,
    loading?: boolean,
    error?: boolean | string,
    isValidUserName?: {
        available: boolean;
        message: string;
    } | null

}

const UsernameInputField: React.FC<UsernameInputFieldProps> = ({
    label,
    value,
    onChange,
    type = 'text',
    className = '',
    disabled,
    loading,
    error,
    isValidUserName
}) => {
    const [isEditable, setIsEditable] = useState(!isValidUserName?.available)
    const inputRef = useRef<HTMLInputElement>(null)

    const id = useId()
    const hasError = Boolean(error)

    useEffect(() => {
        if (isValidUserName?.available) {
            setIsEditable(false)
        }
    }, [isValidUserName])

    const onUpdateHandler = () => {
        // Enable the input before focusing it, while the Update button is being removed.
        flushSync(() => setIsEditable(true))
        inputRef.current?.focus()
    }

    return (
        <div className={`h-11 shadow-lg rounded-lg relative ${className}`}>
            <input id={id}
                ref={inputRef}
                type={type}
                value={value}
                onChange={onChange}
                disabled={!isEditable || loading || disabled}
                placeholder=" "
                className={`
          peer
          w-full h-full
          rounded-lg
          ${!isEditable || loading || disabled ? 'bg-gray-600 opacity-50 cursor-not-allowed' : 'bg-[#1c1f1d]'}
          px-3
          text-white
          text-sm
          outline-none
          border 
          ${hasError
                        ? 'border-error focus:border-error'
                        : 'border-[#3A3F3C] focus:border-orange-500'
                    }
          focus:border-orange-500
        `} />
            <label
                htmlFor={id}
                className={`
          absolute
          left-3
          top-1/2
          -translate-y-1/2
          ${!isEditable || loading || disabled ? 'text-gray-500' : 'text-secondary'}
          text-sm
          pointer-events-none
          transition-all
          duration-200
          peer-focus:-top-2
          peer-focus:px-1
          peer-focus:bg-background-black
          peer-focus:text-xs
           ${hasError
                        ? 'text-error peer-focus:text-error'
                        : !isEditable || loading || disabled
                            ? 'text-gray-500'
                            : 'text-secondary peer-focus:text-orange-500'
                    }
          peer-focus:-translate-y-0
          peer-not-placeholder-shown:-top-2
          peer-not-placeholder-shown:px-1
          peer-not-placeholder-shown:text-xs
          peer-not-placeholder-shown:-translate-y-0
        `}
            >
                {label}
            </label>
            {
                (!isEditable && isValidUserName && Object.keys(isValidUserName).length > 0) && <div className='flex absolute right-3 top-1/2 -translate-y-1/2 items-center gap-4 text-xs'>
                    <button
                        type="button"
                        disabled={loading || disabled}
                        onClick={onUpdateHandler}
                        className="cursor-pointer rounded-sm text-gray-400 hover:text-gray-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 disabled:cursor-not-allowed"
                    >
                        Update
                    </button>
                    {
                        isValidUserName.available ?
                            <span className='text-success font-bold'>Available</span>
                            :
                            <span className='text-error font-bold'>Not Available</span>
                    }
                </div>
            }
            {
                loading &&
                <span className="flex absolute right-4 top-1/2 -translate-y-1/2 items-center gap-2">
                    <span className="h-4 w-4 rounded-full border-2 border-gray-700 border-t-primary animate-spin" />
                </span>
            }
        </div>
    )
}

export default UsernameInputField