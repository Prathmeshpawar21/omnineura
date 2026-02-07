import { MISSION } from '../../utils/constants'
import Card from '../ui/Card'

const Mission = () => {
  return (
    <div className="space-y-12">
      {/* Mission & Vision Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card padding="lg" className="border-l-4 border-blue-600">
          <div className="flex items-start space-x-4">
            <div className="text-4xl">🎯</div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">{MISSION.mission}</p>
            </div>
          </div>
        </Card>

        <Card padding="lg" className="border-l-4 border-purple-600">
          <div className="flex items-start space-x-4">
            <div className="text-4xl">🔭</div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">{MISSION.vision}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Core Values */}
      <div>
        <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">
          Our Core Values
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MISSION.values.map((value, index) => (
            <Card 
              key={index} 
              hover={true}
              className="text-center bg-gradient-to-br from-white to-blue-50"
            >
              <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                {value.title.charAt(0)}
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                {value.title}
              </h4>
              <p className="text-gray-600 text-sm">
                {value.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Mission
