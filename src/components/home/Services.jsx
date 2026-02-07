import { SERVICES } from '../../utils/constants'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Section from '../ui/Section'
import Icon from '../ui/Icon'

const Services = () => {
  return (
    <Section background="gray" id="services">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Our Services
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Comprehensive AI solutions tailored to transform your business and drive innovation
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service) => (
          <Card key={service.id} hover={true} className="service-card">
            <div className="text-center">
              {/* Icon */}
              <div className="flex justify-center mb-4 text-blue-600">
                <Icon name={service.icon} className="w-16 h-16" />
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              
              {/* Description */}
              <p className="text-gray-600 mb-4">
                {service.description}
              </p>
              
              {/* Features */}
              <ul className="text-left space-y-2 mb-6">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-start text-sm text-gray-700">
                    <svg className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </div>

      <div className="text-center mt-12">
        <Button to="/services" size="lg">
          View All Services
        </Button>
      </div>
    </Section>
  )
}

export default Services
