import React, { useId, useState } from 'react'
import { EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons'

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
  const isPassword = type === 'password'
  const [showPassword, setShowPassword] = useState(false)

  const inputType =
    isPassword ? (showPassword ? 'text' : 'password') : type

  return (
    <div id={id} className={`h-11 shadow-lg rounded-lg relative ${className}`}>
      {/* <span className='absolute text-black'>Email</span> */}
      <input id={id}
        type={inputType}
        value={value}
        onChange={onChange}
        disabled={disabled || loading}
        placeholder=" "
        className={`
          peer
          w-full h-full
          rounded-lg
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
          ${disabled || loading ? 'text-gray-500' : 'text-secondary'}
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
              : 'text-secondary peer-focus:text-primary'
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
      {/* 👁 Password Toggle */}
      {isPassword && !loading && (
        <button
          type="button"
          onClick={() => setShowPassword(prev => !prev)}
          disabled={disabled}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-disabled hover:text-gray-400"
        >
          {showPassword ? <EyeInvisibleOutlined /> : <EyeOutlined />}
        </button>
      )}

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