import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'phone'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles = 'font-medium rounded-lg transition-all duration-200 font-sans'

  const variants = {
    primary: 'bg-copper-500 text-white hover:bg-copper-400 active:bg-copper-300',
    secondary: 'bg-white text-text-primary border border-copper-500 hover:bg-cream-100',
    ghost: 'bg-transparent text-text-primary hover:bg-cream-100',
    phone: 'bg-copper-500 text-white hover:bg-copper-400 flex items-center gap-2',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  )
}
