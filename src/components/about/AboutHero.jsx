import { COMPANY_INFO } from '../../utils/constants'

const AboutHero = () => {
  return (
    <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About {COMPANY_INFO.name}
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
            Pioneering AI-native software development to shape the future of technology
          </p>
        </div>
      </div>
    </div>
  )
}

export default AboutHero
