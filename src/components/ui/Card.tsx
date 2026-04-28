import React from 'react'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean
  className?: string
}

export function Card({
  hover = true,
  className = '',
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`
        bg-white rounded-lg p-6 shadow-sm
        ${hover ? 'hover:shadow-lg hover:translate-y-[-4px] transition-all duration-200 cursor-pointer' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  )
}
