import React from 'react'
import { Link } from 'react-router-dom'
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin, ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-navy-900 border-t border-glass-light">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-800/50 to-navy-900/50" />
        <div className="network-bg" />
      </div>

      <div className="relative">
        {/* Main footer content */}
        <div className="section-padding border-b border-glass-light">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Company Info */}
              <div className="space-y-6">
                <Link to="/" className="flex items-center space-x-3 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-400 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <span className="text-xl font-bold text-navy-900">IS</span>
                  </div>
                  <div>
                    <div className="text-2xl font-heading font-bold text-white group-hover:text-teal-400 transition-colors duration-300">
                      ISOM
                    </div>
                    <div className="text-xs text-teal-400 font-light tracking-wider">
                      TECH SOLUTIONS
                    </div>
                  </div>
                </Link>
                <p className="text-gray-300 leading-relaxed">
                  Smart Systems, Web & AI — Under One Trusted Partner. We plan, build, and support technology that simply works.
                </p>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="glass glass-hover p-3 text-teal-400 hover:text-white"
                    aria-label="Facebook"
                  >
                    <Facebook size={20} />
                  </a>
                  <a
                    href="#"
                    className="glass glass-hover p-3 text-teal-400 hover:text-white"
                    aria-label="Twitter"
                  >
                    <Twitter size={20} />
                  </a>
                  <a
                    href="#"
                    className="glass glass-hover p-3 text-teal-400 hover:text-white"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>

              {/* Services */}
              <div className="space-y-6">
                <h3 className="text-xl font-heading font-semibold text-white">Services</h3>
                <div className="space-y-3">
                  <Link
                    to="/ai-solutions"
                    className="block text-gray-300 hover:text-teal-400 transition-colors duration-300"
                  >
                    AI & Data Solutions
                  </Link>
                  <Link
                    to="/smart-systems"
                    className="block text-gray-300 hover:text-teal-400 transition-colors duration-300"
                  >
                    Smart Systems & IoT
                  </Link>
                  <Link
                    to="/web-solutions"
                    className="block text-gray-300 hover:text-teal-400 transition-colors duration-300"
                  >
                    Web Solutions
                  </Link>
                  <a
                    href="#"
                    className="block text-gray-300 hover:text-teal-400 transition-colors duration-300"
                  >
                    Consulting
                  </a>
                  <a
                    href="#"
                    className="block text-gray-300 hover:text-teal-400 transition-colors duration-300"
                  >
                    Support & Maintenance
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div className="space-y-6">
                <h3 className="text-xl font-heading font-semibold text-white">Company</h3>
                <div className="space-y-3">
                  <Link
                    to="/about"
                    className="block text-gray-300 hover:text-teal-400 transition-colors duration-300"
                  >
                    About Us
                  </Link>
                  <a
                    href="#"
                    className="block text-gray-300 hover:text-teal-400 transition-colors duration-300"
                  >
                    Careers
                  </a>
                  <a
                    href="#"
                    className="block text-gray-300 hover:text-teal-400 transition-colors duration-300"
                  >
                    Case Studies
                  </a>
                  <a
                    href="#"
                    className="block text-gray-300 hover:text-teal-400 transition-colors duration-300"
                  >
                    Blog
                  </a>
                  <a
                    href="#"
                    className="block text-gray-300 hover:text-teal-400 transition-colors duration-300"
                  >
                    Contact
                  </a>
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-6">
                <h3 className="text-xl font-heading font-semibold text-white">Get In Touch</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="text-teal-400 mt-1 flex-shrink-0" size={20} />
                    <div className="text-gray-300">
                      <p>Mogadishu, Somalia</p>
                      <p>East Africa Regional Office</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="text-teal-400 flex-shrink-0" size={20} />
                    <p className="text-gray-300">+252 (0) 61 123 4567</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="text-teal-400 flex-shrink-0" size={20} />
                    <p className="text-gray-300">info@isom.tech</p>
                  </div>
                </div>

                {/* Newsletter */}
                <div className="glass p-4 rounded-xl">
                  <h4 className="font-semibold text-white mb-2">Stay Updated</h4>
                  <p className="text-sm text-gray-300 mb-3">Get the latest tech insights</p>
                  <div className="flex">
                    <input
                      type="email"
                      placeholder="Your email"
                      className="flex-1 px-3 py-2 bg-navy-800/50 border border-glass-light rounded-l-lg text-white placeholder-gray-400 focus:outline-none focus:border-teal-400"
                    />
                    <button className="px-4 py-2 bg-teal-500 hover:bg-teal-400 text-white rounded-r-lg transition-colors duration-300">
                      →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
                <p className="text-gray-400 text-sm">
                  © 2025 ISOM Tech Solutions. All rights reserved.
                </p>
                <div className="flex space-x-6">
                  <a href="#" className="text-gray-400 hover:text-teal-400 text-sm transition-colors duration-300">
                    Privacy Policy
                  </a>
                  <a href="#" className="text-gray-400 hover:text-teal-400 text-sm transition-colors duration-300">
                    Terms of Service
                  </a>
                  <a href="#" className="text-gray-400 hover:text-teal-400 text-sm transition-colors duration-300">
                    Cookies
                  </a>
                </div>
              </div>

              {/* Back to top button */}
              <button
                onClick={scrollToTop}
                className="glass glass-hover p-3 text-teal-400 hover:text-white group"
                aria-label="Back to top"
              >
                <ArrowUp size={20} className="group-hover:translate-y-1 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
