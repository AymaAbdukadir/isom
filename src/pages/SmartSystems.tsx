import React, { useEffect } from 'react'
import { Wifi, Building2, Shield, BarChart3, ArrowRight, CheckCircle, TrendingUp, Settings } from 'lucide-react'
import GlassCard from '../components/GlassCard'

const SmartSystems = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up')
        }
      })
    }, observerOptions)

    const animateElements = document.querySelectorAll('.animate-on-scroll')
    animateElements.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const services = [
    {
      icon: Wifi,
      title: 'Real-Time Asset Tracking',
      description: 'Monitor and manage your assets with precision. Our real-time tracking solutions give you complete visibility and control over your valuable resources.',
      features: ['GPS-enabled tracking', 'Real-time alerts', 'Geofencing capabilities', 'Historical data analytics']
    },
    {
      icon: Building2,
      title: 'Smart Building Management',
      description: 'Optimize your facilities with our smart building systems. From energy efficiency to access control and automated security, we create environments that are both intelligent and sustainable.',
      features: ['Energy management', 'Access control systems', 'Environmental monitoring', 'Automated HVAC control']
    },
    {
      icon: Settings,
      title: 'Predictive Maintenance',
      description: 'Prevent downtime before it happens. Our predictive maintenance solutions leverage IoT sensors and data analytics to foresee and address potential equipment issues proactively.',
      features: ['Condition monitoring', 'Failure prediction', 'Maintenance scheduling', 'Performance optimization']
    }
  ]

  const benefits = [
    { metric: '25%', description: 'Reduction in asset loss' },
    { metric: '40%', description: 'Improvement in operational efficiency' },
    { metric: '60%', description: 'Decrease in maintenance costs' },
    { metric: '30%', description: 'Energy savings achieved' }
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      
      <section className="relative min-h-[70vh] flex items-center animated-gradient">
        <div className="absolute inset-0 network-bg opacity-30" />
        
        <div className="relative container-custom">
          <div className="max-w-4xl animate-on-scroll">
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight">
              Smart Systems & <span className="text-gradient">IoT Solutions</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 leading-relaxed mb-8">
              Embrace the future of automation with ISOM's Smart Systems and IoT solutions. 
              We transform ordinary processes into intelligent, connected workflows that enhance efficiency, 
              improve security, and provide real-time data to drive your business forward.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <button className="bg-teal-500 hover:bg-teal-400 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                Schedule IoT Assessment
              </button>
              <button className="glass glass-hover text-white px-8 py-4 rounded-xl font-semibold text-lg border-white/20">
                Explore Solutions
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services Section */}
      <section className="section-padding bg-navy-800/30 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/20 to-navy-800/40" />
        
        <div className="relative container-custom">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Comprehensive <span className="text-gradient">IoT Services</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Transform your operations with our integrated IoT solutions designed for the modern business environment
            </p>
          </div>

          <div className="space-y-16">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div 
                  key={index} 
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center animate-on-scroll ${
                    index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                  }`}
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
                      <p className="text-gray-300 text-lg leading-relaxed mb-6">
                        {service.description}
                      </p>
                      <ul className="space-y-3">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center space-x-3">
                            <CheckCircle className="text-teal-400 flex-shrink-0" size={20} />
                            <span className="text-gray-300">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </GlassCard>
                  </div>
                  
                  <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                    <div className="relative">
                      {/* Placeholder for service illustration */}
                      <div className="glass p-8 rounded-2xl aspect-square flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-teal-400/20" />
                        <Icon className="text-teal-400 floating-element" size={120} />
                        <div className="absolute top-4 left-4 w-3 h-3 bg-teal-400 rounded-full animate-pulse" />
                        <div className="absolute top-8 right-6 w-2 h-2 bg-teal-300 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
                        <div className="absolute bottom-6 left-8 w-4 h-4 bg-teal-500 rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="section-padding bg-gradient-to-r from-navy-900 to-navy-800">
        <div className="container-custom">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Measurable <span className="text-gradient">Business Impact</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our IoT solutions deliver quantifiable results that transform your operations
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 animate-on-scroll">
            {benefits.map((benefit, index) => (
              <GlassCard key={index} className="p-6 text-center group">
                <div className="text-4xl md:text-5xl font-bold text-teal-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {benefit.metric}
                </div>
                <p className="text-gray-300 font-medium">
                  {benefit.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Case Example Section */}
      <section className="section-padding bg-navy-800/50 relative">
        <div className="absolute inset-0">
          <div className="network-bg opacity-20" />
        </div>
        
        <div className="relative container-custom">
          <div className="animate-on-scroll">
            <GlassCard className="p-8 md:p-12 max-w-5xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
                  Success in <span className="text-gradient">Action</span>
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-teal-400 mx-auto mb-8" />
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl font-heading font-bold text-white mb-6">
                    Manufacturing Excellence Through IoT
                  </h3>
                  <p className="text-gray-300 text-lg leading-relaxed mb-8">
                    A leading manufacturing firm partnered with ISOM to implement our IoT-driven asset tracking system. 
                    The comprehensive solution included real-time monitoring, predictive maintenance, and automated reporting.
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center space-x-4">
                      <div className="w-3 h-3 bg-teal-400 rounded-full" />
                      <span className="text-gray-300">25% reduction in asset loss</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-3 h-3 bg-teal-400 rounded-full" />
                      <span className="text-gray-300">Significant boost in operational efficiency</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-3 h-3 bg-teal-400 rounded-full" />
                      <span className="text-gray-300">Enhanced supply chain visibility</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="glass p-6 rounded-xl">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Implementation Timeline</span>
                      <span className="text-teal-400 font-semibold">8 weeks</span>
                    </div>
                  </div>
                  <div className="glass p-6 rounded-xl">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">ROI Achievement</span>
                      <span className="text-teal-400 font-semibold">6 months</span>
                    </div>
                  </div>
                  <div className="glass p-6 rounded-xl">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Assets Monitored</span>
                      <span className="text-teal-400 font-semibold">2,500+</span>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="section-padding bg-navy-900">
        <div className="container-custom">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Enterprise-Grade <span className="text-gradient">Technology Stack</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Built on robust, scalable technologies for mission-critical operations
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-on-scroll">
            {[
              'Industrial IoT Sensors',
              'Edge Computing',
              'Cloud Infrastructure',
              'Machine Learning',
              'Real-time Analytics',
              'Secure Communications',
              'Mobile Applications',
              '24/7 Monitoring'
            ].map((tech, index) => (
              <GlassCard key={index} className="p-4 text-center group">
                <div className="text-teal-400 font-semibold group-hover:text-white transition-colors duration-300">
                  {tech}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-teal-500 to-teal-400 relative overflow-hidden">
        <div className="absolute inset-0 bg-navy-900/10" />
        
        <div className="relative container-custom text-center">
          <div className="max-w-4xl mx-auto animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Ready to Transform Your Processes?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Connect with our IoT experts to discover how smart systems can revolutionize your operations.
            </p>
            <button className="bg-navy-900 hover:bg-navy-800 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105">
              Talk to Our IoT Experts Today
            </button>
          </div>
        </div>
      </section>
    </div>
    
    
  )
}

export default SmartSystems
