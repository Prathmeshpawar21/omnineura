import { SERVICES } from '../utils/constants'
import Section from '../components/ui/Section'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

const Services = () => {
  return (
    <div>
      {/* Services Hero */}
      <Section background="gradient" padding="lg">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Services
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Comprehensive AI-native software development solutions designed to transform your business
          </p>
        </div>
      </Section>

      {/* Services Grid */}
      <Section background="white">
        <div className="space-y-16">
          {SERVICES.map((service, index) => (
            <div 
              key={service.id}
              className={`flex flex-col ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } gap-8 items-center`}
            >
              {/* Icon/Visual */}
              <div className="flex-shrink-0">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-6xl shadow-xl">
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <Card className="flex-1" padding="lg">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h2>
                <p className="text-gray-600 text-lg mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-2">
                      <span className="text-blue-600 font-bold mt-1">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          ))}
        </div>
      </Section>

      {/* Technology Stack */}
      <Section background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Technology Stack
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We leverage cutting-edge technologies to build robust AI solutions
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: 'Python', icon: '🐍' },
            { name: 'TensorFlow', icon: '🧠' },
            { name: 'React', icon: '⚛️' },
            { name: 'FastAPI', icon: '⚡' },
            { name: 'Docker', icon: '🐳' },
            { name: 'Kubernetes', icon: '☸️' },
            { name: 'AWS', icon: '☁️' },
            { name: 'PostgreSQL', icon: '🐘' }
          ].map((tech, index) => (
            <Card key={index} hover={true} className="text-center">
              <div className="text-4xl mb-3">{tech.icon}</div>
              <div className="font-semibold text-gray-900">{tech.name}</div>
            </Card>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section background="white">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and how our AI services can help you achieve your goals
          </p>
          <Button 
            to="/contact"
            className="bg-white text-blue-600 hover:bg-gray-100"
            size="lg"
          >
            Contact Us Today
          </Button>
        </div>
      </Section>
    </div>
  )
}

export default Services
