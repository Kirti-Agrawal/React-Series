import React from 'react'

//For Componenet Resuability

function Button({
  children,
  className = '',
  textColor = 'text-white',
  bgColor = 'bg-blue-500',
  type = 'button',
  ...props
}) {
  return (
    <button className={`px-4 py-2 rounded-lg  ${textColor} ${bgColor} ${className}`} {...props}>
      {children}
    </button>
  )
}

export default Button