import { TEAM_MEMBERS } from '../../utils/constants'
import Card from '../ui/Card'

const Team = () => {
  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Meet Our Team
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Talented professionals dedicated to delivering exceptional AI solutions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {TEAM_MEMBERS.map((member) => (
          <Card key={member.id} hover={true} className="text-center">
            {/* Avatar */}
            <div className="relative inline-block mb-6">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                {member.name.split(' ').map(n => n.charAt(0)).join('')}
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-green-500 rounded-full border-4 border-white"></div>
            </div>

            {/* Info */}
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {member.name}
            </h3>
            <p className="text-blue-600 font-semibold mb-3">
              {member.role}
            </p>
            <p className="text-gray-600 text-sm">
              {member.description}
            </p>

            {/* Skills/Tags */}
            <div className="flex flex-wrap gap-2 justify-center mt-4">
              {member.id === 1 && (
                <>
                  <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">Strategy</span>
                  <span className="bg-purple-100 text-purple-800 text-xs px-3 py-1 rounded-full">Vision</span>
                </>
              )}
              {member.id === 2 && (
                <>
                  <span className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full">ML/AI</span>
                  <span className="bg-yellow-100 text-yellow-800 text-xs px-3 py-1 rounded-full">Python</span>
                </>
              )}
              {member.id === 3 && (
                <>
                  <span className="bg-pink-100 text-pink-800 text-xs px-3 py-1 rounded-full">React</span>
                  <span className="bg-indigo-100 text-indigo-800 text-xs px-3 py-1 rounded-full">FastAPI</span>
                </>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Join Team CTA */}
      <div className="mt-12 text-center">
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Join Our Team
          </h3>
          <p className="text-gray-700 mb-6">
            We're always looking for talented individuals to join our mission
          </p>
          <a 
            href="mailto:careers@omnineura.com"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
          >
            View Open Positions
          </a>
        </Card>
      </div>
    </div>
  )
}

export default Team
