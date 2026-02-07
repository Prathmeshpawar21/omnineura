const Section = ({ 
  children, 
  className = '', 
  background = 'white',
  padding = 'default',
  id
}) => {
  const backgrounds = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    dark: 'bg-gray-900 text-white',
    gradient: 'bg-gradient-to-br from-blue-50 to-purple-50'
  }
  
  const paddings = {
    none: '',
    sm: 'py-8',
    default: 'py-16',
    lg: 'py-24'
  }
  
  return (
    <section 
      id={id}
      className={`${backgrounds[background]} ${paddings[padding]} ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  )
}

export default Section
