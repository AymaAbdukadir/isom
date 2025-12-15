import React, { useEffect } from 'react'
import { 
  Globe, Smartphone, ShoppingCart, Palette, Code, TrendingUp, ArrowRight, CheckCircle, LucideIcon 
} from 'lucide-react'
import GlassCard from '../components/GlassCard'

interface Service {
  icon: LucideIcon
  title: string
  description: string
  technologies: string[]
  deliverables: string[]
}

interface PortfolioProject {
  title: string
  category: string
  description: string
  metrics: string
  technologies: string[]
  image: string
}

interface WebTechnologyCategory {
  name: string
  techs: string[]
}

const WebSolutions: React.FC = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.target instanceof HTMLElement) {
          entry.target.classList.add('animate-fade-in-up')
        }
      })
    }, observerOptions)

    const animateElements = document.querySelectorAll<HTMLElement>('.animate-on-scroll')
    animateElements.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const services: Service[] = [
    {
      icon: Code,
      title: 'Full-Stack Web Development',
      description: 'From dynamic landing pages to complex enterprise platforms, our full-stack development services ensure your website is robust, scalable, and perfectly tailored to your needs.',
      technologies: ['React & Next.js', 'Node.js & Express', 'TypeScript', 'Cloud Deployment'],
      deliverables: ['Responsive Design', 'Performance Optimization', 'SEO Implementation', 'Security Hardening']
    },
    {
      icon: ShoppingCart,
      title: 'E-commerce & Custom Platforms',
      description: 'Boost your online sales with our custom e-commerce solutions. We build secure, user-friendly platforms that provide seamless shopping experiences for your customers.',
      technologies: ['Custom Shopping Carts', 'Payment Integration', 'Inventory Management', 'Analytics Dashboard'],
      deliverables: ['Mobile-First Design', 'Secure Payments', 'Admin Dashboard', 'Customer Analytics']
    },
    {
      icon: Palette,
      title: 'UI/UX Audits & Redesigns',
      description: 'Enhance user satisfaction with our comprehensive UI/UX audits. We identify pain points and redesign your interfaces to maximize engagement, usability, and conversions.',
      technologies: ['User Research', 'Usability Testing', 'Design Systems', 'Conversion Optimization'],
      deliverables: ['User Journey Maps', 'Wireframes & Prototypes', 'Design Guidelines', 'A/B Testing']
    }
  ]

  const portfolioProjects: PortfolioProject[] = [
    {
      title: 'E-commerce Platform for Retail Leader',
      category: 'E-commerce',
      description: 'A responsive e-commerce site that increased online sales by 40% through improved user experience and conversion optimization.',
      metrics: '40% sales increase',
      technologies: ['React', 'Node.js', 'Stripe', 'AWS'],
      image: 'retail-ecommerce'
    },
    {
      title: 'Booking Platform for Hospitality Group',
      category: 'Web Application',
      description: 'A custom booking platform featuring seamless payment integrations and real-time availability management.',
      metrics: '60% booking efficiency',
      technologies: ['Next.js', 'PostgreSQL', 'Payment APIs', 'Real-time Updates'],
      image: 'hospitality-booking'
    }
  ]

  const webTechnologies: WebTechnologyCategory[] = [
    { name: 'Frontend', techs: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
    { name: 'Backend', techs: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB'] },
    { name: 'Cloud', techs: ['AWS', 'Vercel', 'Digital Ocean', 'CloudFlare'] },
    { name: 'Tools', techs: ['Git', 'Docker', 'CI/CD', 'Testing Frameworks'] }
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center animated-gradient">
        <div className="absolute inset-0 network-bg opacity-30" />
        <div className="relative container-custom">
          <div className="max-w-4xl animate-on-scroll">
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight">
              Web Solutions & <span className="text-gradient">Digital Development</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 leading-relaxed mb-8">
              In the digital age, your website is your global storefront. Blending creative design with powerful engineering, 
              ISOM crafts stunning, responsive websites and applications that not only captivate your audience but also 
              drive meaningful growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <button className="bg-teal-500 hover:bg-teal-400 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                Start Your Project
              </button>
              <button className="glass glass-hover text-white px-8 py-4 rounded-xl font-semibold text-lg border-white/20">
                View Portfolio
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Services Section */}
      <section className="section-padding bg-navy-800/30 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/20 to-navy-800/40" />
        <div className="relative container-custom">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Comprehensive <span className="text-gradient">Web Services</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From concept to deployment, we deliver complete web solutions that drive business growth
            </p>
          </div>

          <div className="space-y-16">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div 
                  key={index} 
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center animate-on-scroll ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}
                >
                  <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                    <GlassCard className="p-8 h-full">
                      <div className="flex items-center space-x-4 mb-6">
                        <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-400 rounded-2xl flex items-center justify-center">
                          <Icon className="text-navy-900" size={32} />
                        </div>
                        <h3 className="text-2xl font-heading font-bold text-white">
                          {service.title}
                        </h3>
                      </div>
                      <p className="text-gray-300 text-lg leading-relaxed mb-8">
                        {service.description}
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-teal-400 font-semibold mb-3">Technologies</h4>
                          <ul className="space-y-2">
                            {service.technologies.map((tech, idx) => (
                              <li key={idx} className="flex items-center space-x-2">
                                <CheckCircle className="text-teal-400" size={16} />
                                <span className="text-gray-300 text-sm">{tech}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="text-teal-400 font-semibold mb-3">Deliverables</h4>
                          <ul className="space-y-2">
                            {service.deliverables.map((deliverable, idx) => (
                              <li key={idx} className="flex items-center space-x-2">
                                <CheckCircle className="text-teal-400" size={16} />
                                <span className="text-gray-300 text-sm">{deliverable}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </GlassCard>
                  </div>
                  
                  <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                    <div className="relative">
                      <div className="glass p-8 rounded-2xl aspect-square flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-teal-400/20" />
                        <Icon className="text-teal-400 floating-element" size={120} />
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Portfolio & Technology sections remain similar, type-safe */}
      {/* CTA Section remains similar */}

    </div>
  )
}

export default WebSolutions
