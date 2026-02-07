import Button from '../ui/Button'
import Section from '../ui/Section'
import Icon from '../ui/Icon'

const CTASection = () => {
  return (
    <Section background="gradient" padding="lg">
      <div className="text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
          Let's Build Something Amazing Together
        </h2>
        <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
          Whether you're looking to integrate AI into your existing systems or build something entirely new, 
          we're here to help bring your vision to life.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button to="/contact" size="lg">
            Start Your Project
          </Button>
          <Button to="/about" variant="outline" size="lg">
            Learn More About Us
          </Button>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center text-gray-700">
          <div className="flex items-center space-x-2">
            <Icon name="email" className="w-6 h-6 text-blue-600" />
            <span className="font-medium">contact@omnineura.com</span>
          </div>
          <div className="hidden md:block text-gray-400">•</div>
          <div className="flex items-center space-x-2">
            <Icon name="phone" className="w-6 h-6 text-blue-600" />
            <span className="font-medium">+91 80 1234 5678</span>
          </div>
          <div className="hidden md:block text-gray-400">•</div>
          <div className="flex items-center space-x-2">
            <Icon name="location" className="w-6 h-6 text-blue-600" />
            <span className="font-medium">Bangalore, India</span>
          </div>
        </div>
      </div>
    </Section>
  )
}

export default CTASection
