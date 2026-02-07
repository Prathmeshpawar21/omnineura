import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { COMPANY_INFO } from '../../utils/constants'

const Hero = () => {
  return (
    <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 text-white overflow-hidden">
      {/* 3D Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-xl float-3d"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-purple-300 rounded-full mix-blend-overlay filter blur-xl float-3d" style={{animationDelay: '2s'}}></div>
        <div className="absolute -bottom-8 left-1/2 w-80 h-80 bg-blue-300 rounded-full mix-blend-overlay filter blur-xl float-3d" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 perspective-container">
        <div className="text-center">
          {/* Badge with 3D effect */}
          <div className="inline-block mb-6 pop-out-3d">
            <span className="glass-3d text-white px-6 py-3 rounded-full text-sm font-bold inline-flex items-center space-x-2">
              <Icon name="rocket" className="w-5 h-5" />
              <span>AI-Native Solutions</span>
            </span>
          </div>

          {/* Main Heading with 3D Text */}
          <h1 className="hero-title text-5xl md:text-7xl font-black mb-6 leading-tight">
            Building the Future with
            <span className="block gradient-3d-text neon-3d mt-2">
              Artificial Intelligence
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto font-medium text-3d-light">
            {COMPANY_INFO.description}
          </p>

          {/* Description */}
          <p className="text-lg text-blue-200 mb-10 max-w-2xl mx-auto">
            Transform your business with cutting-edge AI solutions. We specialize in creating intelligent software that learns, adapts, and delivers exceptional results.
          </p>

          {/* CTA Buttons - FIXED */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center perspective-container">
            <Button 
              to="/contact" 
              size="lg"
              variant="primary"
            >
              Get Started
            </Button>
            <Button 
              to="/services" 
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-blue-600"
            >
              <span>Our Services</span>
              <Icon name="arrow" className="w-4 h-4 ml-2" />
            </Button>
          </div>

          {/* Stats with 3D Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-16 border-t border-white/20">
            {[
              { value: '100+', label: 'AI Models', delay: '0s' },
              { value: '50+', label: 'Projects', delay: '0.1s' },
              { value: '99%', label: 'Accuracy', delay: '0.2s' },
              { value: '24/7', label: 'Support', delay: '0.3s' }
            ].map((stat, index) => (
              <div 
                key={index} 
                className="card-3d bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 pop-out-3d"
                style={{animationDelay: stat.delay}}
              >
                <div className="text-4xl md:text-5xl font-black mb-2 gradient-3d-text">{stat.value}</div>
                <div className="text-blue-200 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
