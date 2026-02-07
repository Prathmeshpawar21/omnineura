const Card = ({ 
  children, 
  className = '', 
  hover = false,
  padding = 'default' 
}) => {
  const paddingStyles = {
    none: '',
    sm: 'p-4',
    default: 'p-6',
    lg: 'p-8'
  }
  
  const hoverStyles = hover 
    ? 'hover:shadow-xl hover:-translate-y-1 transition-all duration-300' 
    : ''
  
  return (
    <div 
      className={`bg-white rounded-lg shadow-md ${paddingStyles[padding]} ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  )
}

export default Card
