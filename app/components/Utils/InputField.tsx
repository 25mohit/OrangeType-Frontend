import React, { useId } from 'react'

type InputFieldProps = {
  label: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  type?: React.HTMLInputTypeAttribute
  className?: string,
  disabled?: boolean,
  loading?: boolean,
  error?: boolean | string

}

const InputField: React.FC<InputFieldProps> = ({
  label,
  value,
  onChange,
  type = 'text',
  className = '',
  disabled,
  loading,
  error,

}) => {
  const id = useId()
  const hasError = Boolean(error)

  return (
    <div id={id} className={`h-11 shadow-lg rounded-[8px] relative ${className}`}>
      {/* <span className='absolute text-black'>Email</span> */}
      <input id={id}
        type={type}
        value={value}
        onChange={onChange}
        disabled={disabled || loading}
        placeholder=" "
        className={`
          peer
          w-full h-full
          rounded-[8px]
          ${disabled || loading ? 'bg-gray-600 opacity-50 cursor-not-allowed' : 'bg-[#1c1f1d]'}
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
          ${disabled || loading ? 'text-gray-500' : 'text-[#C4C2BD]'}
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
            : disabled || loading
              ? 'text-gray-500'
              : 'text-[#C4C2BD] peer-focus:text-orange-500'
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
        loading &&
        <span className="flex absolute right-3 top-1/2 -translate-y-1/2 items-center gap-2">
          <span className="h-4 w-4 rounded-full border-2 border-gray-700 border-t-primary animate-spin" />
        </span>
      }
    </div>
  )
}

export default InputField