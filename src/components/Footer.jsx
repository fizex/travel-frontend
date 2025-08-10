import { Globe, Mail, MapPin, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const Footer = () => {
  const categories = [
    'Historical Oddities',
    'Natural Wonders', 
    'Urban Exploration',
    'Cultural Traditions',
    'Abandoned Places',
    'Local Food & Bars'
  ]

  const quickLinks = [
    'About Us',
    'Contact',
    'Privacy Policy',
    'Terms of Service',
    'Advertise With Us',
    'Submit a Destination'
  ]

  const resources = [
    'Travel Planning Guide',
    'Photography Tips',
    'Safety Guidelines',
    'Gear Recommendations',
    'Travel Insurance',
    'Visa Information'
  ]

  return (
    <footer className="bg-slate-900 text-white">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">
              Never Miss a Hidden Wonder
            </h3>
            <p className="text-emerald-100 mb-8 max-w-2xl mx-auto">
              Get weekly updates on newly discovered destinations, exclusive travel tips, and special offers delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="bg-white text-gray-900 border-0 flex-1"
              />
              <Button className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-2 whitespace-nowrap">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <Globe className="h-8 w-8 text-emerald-400" />
                <div>
                  <h3 className="text-xl font-bold">Hidden Wonders</h3>
                  <p className="text-sm text-gray-400">Off-the-beaten-path travel</p>
                </div>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Discover extraordinary destinations that most travelers never find. From forgotten ruins to secret natural pools, we guide you to the world's hidden wonders.
              </p>
              <div className="space-y-2 text-sm text-gray-400">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-emerald-400" />
                  <span>hello@hiddenwonders.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-emerald-400" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-emerald-400" />
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </div>

            {/* Categories */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-emerald-400">Categories</h4>
              <ul className="space-y-2">
                {categories.map((category) => (
                  <li key={category}>
                    <a 
                      href={`#${category.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                    >
                      {category}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-emerald-400">Quick Links</h4>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link}>
                    <a 
                      href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-emerald-400">Resources</h4>
              <ul className="space-y-2">
                {resources.map((resource) => (
                  <li key={resource}>
                    <a 
                      href={`#${resource.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                    >
                      {resource}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-gray-400 mb-4 md:mb-0">
              © 2025 Hidden Wonders. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#privacy" className="hover:text-white transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#terms" className="hover:text-white transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#cookies" className="hover:text-white transition-colors duration-200">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

