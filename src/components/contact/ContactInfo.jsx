import { COMPANY_INFO } from '../../utils/constants'
import Card from '../ui/Card'
import Icon from '../ui/Icon'

const ContactInfo = () => {
  const contactDetails = [
    {
      icon: 'location',
      title: 'Visit Us',
      content: COMPANY_INFO.address.full,
      link: `https://maps.google.com/?q=${encodeURIComponent(COMPANY_INFO.address.full)}`
    },
    {
      icon: 'email',
      title: 'Email Us',
      content: COMPANY_INFO.email,
      link: `mailto:${COMPANY_INFO.email}`
    },
    {
      icon: 'phone',
      title: 'Call Us',
      content: COMPANY_INFO.phone,
      link: `tel:${COMPANY_INFO.phone}`
    }
  ]

  return (
    <div className="space-y-6">
      {contactDetails.map((detail, index) => (
        <Card key={index} padding="lg" hover={true}>
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white shadow-lg">
              <Icon name={detail.icon} className="w-7 h-7" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {detail.title}
              </h3>
              <a 
                href={detail.link}
                className="text-blue-600 hover:text-blue-700 transition-colors break-words"
                target={detail.icon === 'location' ? '_blank' : undefined}
                rel={detail.icon === 'location' ? 'noopener noreferrer' : undefined}
              >
                {detail.content}
              </a>
            </div>
          </div>
        </Card>
      ))}

      {/* Business Hours */}
      <Card padding="lg" className="bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="flex items-start space-x-4">
          <div className="text-white">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-3">Business Hours</h3>
            <div className="space-y-2 text-blue-100">
              <p className="flex justify-between">
                <span>Monday - Friday:</span>
                <span className="font-semibold text-white ml-4">9:00 AM - 6:00 PM</span>
              </p>
              <p className="flex justify-between">
                <span>Saturday:</span>
                <span className="font-semibold text-white ml-4">10:00 AM - 4:00 PM</span>
              </p>
              <p className="flex justify-between">
                <span>Sunday:</span>
                <span className="font-semibold text-white ml-4">Closed</span>
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Quick Response */}
      <Card padding="lg" className="bg-green-50 border-2 border-green-200">
        <div className="text-center">
          <svg className="w-10 h-10 text-green-600 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <h3 className="font-bold text-gray-900 mb-2">Quick Response</h3>
          <p className="text-sm text-gray-600">
            We typically respond within 24 hours on business days
          </p>
        </div>
      </Card>
    </div>
  )
}

export default ContactInfo
