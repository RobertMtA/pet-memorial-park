import React, { useState, useRef, useId } from 'react'
import './AnimatedInput.css'

const AnimatedInput = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  success,
  icon,
  required = false,
  disabled = false,
  className = '',
  name,
  id,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false)
  const [hasValue, setHasValue] = useState(value ? true : false)
  const inputRef = useRef(null)
  const generatedId = useId()
  const inputId = id || generatedId

  const handleFocus = () => {
    setIsFocused(true)
  }

  const handleBlur = () => {
    setIsFocused(false)
    setHasValue(value ? true : false)
  }

  const handleChange = (e) => {
    const newValue = e.target.value
    setHasValue(newValue.length > 0)
    if (onChange) {
      onChange(e)
    }
  }

  const inputClass = `
    animated-input
    ${isFocused ? 'animated-input--focused' : ''}
    ${hasValue ? 'animated-input--has-value' : ''}
    ${error ? 'animated-input--error' : ''}
    ${success ? 'animated-input--success' : ''}
    ${disabled ? 'animated-input--disabled' : ''}
    ${className}
  `.trim()

  return (
    <div className={inputClass}>
      <div className="animated-input__container">
        {icon && (
          <div className="animated-input__icon">
            {icon}
          </div>
        )}
        
        <div className="animated-input__field">
          <input
            ref={inputRef}
            id={inputId}
            name={name}
            type={type}
            value={value}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder={placeholder}
            required={required}
            disabled={disabled}
            className="animated-input__input"
            {...props}
          />
          
          {label && (
            <label htmlFor={inputId} className="animated-input__label">
              {label}
              {required && <span className="animated-input__required">*</span>}
            </label>
          )}
          
          <div className="animated-input__border"></div>
        </div>
      </div>
      
      {(error || success) && (
        <div className="animated-input__message">
          {error && <span className="animated-input__error-message">{error}</span>}
          {success && <span className="animated-input__success-message">{success}</span>}
        </div>
      )}
    </div>
  )
}

export default AnimatedInput