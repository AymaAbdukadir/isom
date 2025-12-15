import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import AnimatedIcon from './AnimatedIcon'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'AI & Data Solutions', path: '/ai-solutions' },
    { name: 'Smart Systems & IoT', path: '/smart-systems' },
    { name: 'Web Solutions', path: '/web-solutions' },
    { name: 'About Us', path: '/about' },
  ]

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-navy-900/90 backdrop-blur-heavy border-b border-teal-500/20' : 'bg-transparent'
    }`}>
      <nav className="container-custom">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-4 group ml-2">
            <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-400 rounded-lg flex items-center justify-center group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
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

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-4 py-2 transition-all duration-300 group ${
                  location.pathname === item.path
                    ? 'text-teal-400'
                    : 'text-white hover:text-teal-400'
                }`}
              >
                <span className="relative z-10 font-medium group-hover:scale-105 inline-block transition-transform duration-300">{item.name}</span>
                {location.pathname === item.path && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-teal-500 to-teal-400 transform scale-x-100 transition-transform duration-300" />
                )}
                {location.pathname !== item.path && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-teal-500 to-teal-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                )}
              </Link>
            ))}

            {/* CTA Button */}
            <Link
              to="#contact"
              className="bg-gradient-to-r from-teal-500 to-teal-400 text-navy-900 px-6 py-3 font-semibold hover:from-teal-400 hover:to-teal-300 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-teal-400/25"
            >
              Book a Site Survey
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden bg-navy-800/50 p-2 backdrop-blur-sm border border-teal-500/20 hover:bg-navy-700/50 transition-all duration-300"
            aria-label="Toggle menu"
          >
            <AnimatedIcon 
              Icon={isOpen ? X : Menu} 
              size={24} 
              hoverEffect="rotate"
              className="text-teal-400"
            />
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-navy-900/95 backdrop-blur-heavy mt-1 mx-4 border border-teal-500/20 overflow-hidden animate-fade-in-up">
            <div className="py-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-6 py-3 transition-colors duration-300 ${
                    location.pathname === item.path
                      ? 'text-teal-400 bg-teal-500/10'
                      : 'text-white hover:text-teal-400 hover:bg-teal-500/5'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="px-6 pt-4">
                <Link
                  to="#contact"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-gradient-to-r from-teal-500 to-teal-400 text-navy-900 px-6 py-3 font-semibold hover:from-teal-400 hover:to-teal-300 transition-all duration-300"
                >
                  Book a Site Survey
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header
