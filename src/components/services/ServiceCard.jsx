import Card from '../ui/Card'

const ServiceCard = ({ service, featured = false }) => {
  return (
    <Card 
      hover={true}
      className={`h-full ${featured ? 'border-2 border-blue-500 shadow-xl' : ''}`}
    >
      {featured && (
        <div className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4">
          POPULAR
        </div>
      )}

      {/* Icon */}
      <div className="text-5xl mb-4">{service.icon}</div>

      {/* Title */}
      <h3 className="text-2xl font-bold text-gray-900 mb-3">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 mb-6 leading-relaxed">
        {service.description}
      </p>

      {/* Features List */}
      <div className="space-y-3 mb-6">
        {service.features.map((feature, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
              <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-gray-700 text-sm">{feature}</span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
        Learn More
      </button>
    </Card>
  )
}

export default ServiceCard
