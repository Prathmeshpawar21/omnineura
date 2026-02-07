import { COMPANY_INFO, MISSION, TEAM_MEMBERS } from '../utils/constants'
import Section from '../components/ui/Section'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

const About = () => {
  return (
    <div>
      {/* About Hero */}
      <Section background="gradient" padding="lg">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About {COMPANY_INFO.name}
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-4">
            {COMPANY_INFO.tagline}
          </p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We are a cutting-edge AI-native software development company based in {COMPANY_INFO.address.city}, 
            dedicated to building intelligent solutions that transform businesses and drive innovation.
          </p>
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section background="white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <Card padding="lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="text-3xl mr-3">🎯</span>
              Our Mission
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              {MISSION.mission}
            </p>
          </Card>

          <Card padding="lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="text-3xl mr-3">🔭</span>
              Our Vision
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              {MISSION.vision}
            </p>
          </Card>
        </div>

        {/* Values */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Core Values
          </h2>
          <p className="text-lg text-gray-600">
            The principles that guide everything we do
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MISSION.values.map((value, index) => (
            <Card key={index} hover={true} className="text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {value.title}
              </h3>
              <p className="text-gray-600">
                {value.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Team Section */}
      <Section background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Team
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A passionate team of AI experts, engineers, and innovators
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member) => (
            <Card key={member.id} hover={true}>
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-blue-600 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600">
                  {member.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Company Info */}
      <Section background="white">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                Ready to Work With Us?
              </h2>
              <p className="text-blue-100 text-lg mb-6">
                Let's discuss how we can help transform your business with AI-powered solutions.
              </p>
              <Button 
                to="/contact"
                className="bg-white text-blue-600 hover:bg-gray-100"
              >
                Get in Touch
              </Button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">📍</span>
                <span>{COMPANY_INFO.address.full}</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-2xl">📧</span>
                <span>{COMPANY_INFO.email}</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-2xl">📞</span>
                <span>{COMPANY_INFO.phone}</span>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  )
}

export default About
