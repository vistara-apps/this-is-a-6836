import React from 'react'

const Card = ({ children, className = '', variant = 'default', ...props }) => {
  const variants = {
    default: 'glass-card shadow-card',
    compact: 'glass-card shadow-card p-4',
    elevated: 'glass-card shadow-modal'
  }

  return (
    <div 
      className={`rounded-lg ${variants[variant]} ${className}`} 
      {...props}
    >
      {children}
    </div>
  )
}

export default Card