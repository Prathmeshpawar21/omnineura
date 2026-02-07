import { WHY_CHOOSE_US } from '../../utils/constants'
import Section from '../ui/Section'
import Icon from '../ui/Icon'

const WhyChooseUs = () => {
  return (
    <Section background="white">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Why Choose Omnineura?
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Partner with us for AI solutions that deliver real business value
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {WHY_CHOOSE_US.map((item) => (
          <div 
            key={item.id}
            className="flex items-start space-x-4 p-6 rounded-lg hover:bg-gray-50 transition-colors duration-200"
          >
            {/* Icon */}
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                <Icon name={item.icon} className="w-8 h-8" />
              </div>
            </div>
            
            {/* Content */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Additional Info */}
      <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-white text-center">
        <h3 className="text-2xl md:text-3xl font-bold mb-4">
          Ready to Transform Your Business?
        </h3>
        <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
          Join leading companies that trust Omnineura for their AI development needs
        </p>
        <div className="flex flex-wrap gap-4 justify-center text-sm">
          <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
            Enterprise-Grade Security
          </div>
          <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
            Scalable Solutions
          </div>
          <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
            Dedicated Support
          </div>
        </div>
      </div>
    </Section>
  )
}

export default WhyChooseUs
