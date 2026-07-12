const variants = {
  primary:
    'bg-orange text-white hover:bg-orange-dark shadow-lg shadow-orange/25 hover:shadow-orange/40',
  outline:
    'border-2 border-white text-white hover:bg-white hover:text-navy',
  outlineDark:
    'border-2 border-navy text-navy hover:bg-navy hover:text-white',
  ghost: 'text-orange hover:bg-orange/10',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-orange focus:ring-offset-2 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
