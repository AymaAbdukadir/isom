import React, { useState, useEffect } from 'react'
import { Brain, Database, BarChart3, Bot, TrendingUp, Users, DollarSign, Clock, ArrowRight } from 'lucide-react'
import GlassCard from '../components/GlassCard'

const AIDataSolutions = () => {
  const [activeTab, setActiveTab] = useState(0)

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

  const tabs = [
    {
      title: 'Intelligent Automation & RPA',
      subtitle: 'Automate Your Operations',
      icon: Bot,
      content: 'Eliminate repetitive, manual tasks with our Robotic Process Automation (RPA) and workflow automation solutions. From data entry to customer onboarding, we build intelligent systems that reduce operational waste and free up your team to focus on high-value work.'
    },
    {
      title: 'AI-Powered Chatbots & Communication',
      subtitle: 'Enhance Customer Engagement',
      icon: Brain,
      content: 'Automate customer interactions 24/7 with our advanced machine learning and Natural Language Processing (NLP) chatbots. We specialize in developing assistants that are fluent in both English and Somali, providing instant support and personalizing user experiences.'
    },
    {
      title: 'Predictive Analytics',
      subtitle: 'Anticipate Future Trends',
      icon: TrendingUp,
      content: 'Make proactive, data-driven decisions with our predictive analytics solutions. We help you anticipate market shifts, forecast demand, and identify opportunities before they arise, giving you a powerful competitive advantage.'
    },
    {
      title: 'Data Strategy & Architecture',
      subtitle: 'Build Your Data Foundation',
      icon: Database,
      content: 'Develop a comprehensive data strategy with our expert guidance. We design and implement scalable, secure data architectures that support your business objectives and prepare you for future growth.'
    }
  ]

  const businessImpacts = [
    {
      icon: DollarSign,
      title: 'Increase Revenue',
      description: 'Personalize experiences and identify new opportunities',
      metric: '30% cost reduction'
    },
    {
      icon: BarChart3,
      title: 'Reduce Operational Costs',
      description: 'Automate workflows and minimize manual errors',
      metric: '20% revenue increase'
    },
    {
      icon: Brain,
      title: 'Enhance Decision-Making',
      description: 'Turn data into clear, actionable insights',
      metric: '50% faster insights'
    },
    {
      icon: Clock,
      title: 'Minimize Downtime',
      description: 'Use predictive maintenance to prevent issues before they happen',
      metric: '60% less downtime'
    }
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center animated-gradient">
        <div className="absolute inset-0 network-bg opacity-30" />
        
        <div className="relative container-custom">
          <div className="max-w-4xl animate-on-scroll">
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight">
              AI & Intelligent <span className="text-gradient">Automation Solutions</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 leading-relaxed mb-8">
              Unlock the full potential of your organization with ISOM's AI and automation solutions. 
              We turn raw data into your most valuable asset, building intelligent systems that drive strategic growth, 
              enhance decision-making, and automate complex processes.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <button className="bg-teal-500 hover:bg-teal-400 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                Get AI Consultation
              </button>
              <button className="glass glass-hover text-white px-8 py-4 rounded-xl font-semibold text-lg border-white/20">
                View Case Studies
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tabbed Section */}
      <section className="section-padding bg-navy-800/30 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/20 to-navy-800/40" />
        
        <div className="relative container-custom">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Our <span className="text-gradient">AI Solutions</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive AI services designed to transform your business operations and drive measurable results
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="mb-12 animate-on-scroll">
            <div className="flex flex-wrap justify-center gap-4">
              {tabs.map((tab, index) => {
                const Icon = tab.icon
                return (
                  <button
                    key={index}
                    onClick={() => setActiveTab(index)}
                    className={`glass p-4 rounded-xl transition-all duration-300 ${
                      activeTab === index 
                        ? 'bg-teal-500/20 border-teal-400/50 shadow-glasshover' 
                        : 'glass-hover'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon 
                        className={`${activeTab === index ? 'text-teal-400' : 'text-white'}`} 
                        size={24} 
                      />
                      <span className={`font-semibold ${
                        activeTab === index ? 'text-teal-400' : 'text-white'
                      }`}>
                        {tab.subtitle}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Tab Content */}
          <div className="animate-on-scroll">
            <GlassCard className="p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="flex items-center space-x-4 mb-6">
                    {React.createElement(tabs[activeTab].icon, {
                      className: "text-teal-400",
                      size: 48
                    })}
                    <div>
                      <h3 className="text-2xl font-heading font-bold text-white mb-2">
                        {tabs[activeTab].subtitle}
                      </h3>
                      <p className="text-teal-400 font-semibold">
                        {tabs[activeTab].title}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-300 text-lg leading-relaxed mb-6">
                    {tabs[activeTab].content}
                  </p>
                  <button className="inline-flex items-center text-teal-400 hover:text-teal-300 font-semibold text-lg group">
                    Learn More 
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                  </button>
                </div>
                
                <div className="relative">
                  <div className="glass p-8 rounded-2xl">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">Implementation Time</span>
                        <span className="text-teal-400 font-semibold">2-6 weeks</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">ROI Timeline</span>
                        <span className="text-teal-400 font-semibold">3-6 months</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">Support Level</span>
                        <span className="text-teal-400 font-semibold">24/7 Enterprise</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">Scalability</span>
                        <span className="text-teal-400 font-semibold">Unlimited</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Business Impact Section */}
      <section className="section-padding bg-gradient-to-r from-navy-900 to-navy-800">
        <div className="container-custom">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Technology That Delivers <span className="text-gradient">Measurable Outcomes</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Our AI solutions have helped clients achieve transformational business results
            </p>
          </div>

          {/* Impact Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16 animate-on-scroll">
            {businessImpacts.map((impact, index) => {
              const Icon = impact.icon
              return (
                <GlassCard key={index} className="p-6 text-center group">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-400 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="text-navy-900" size={28} />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-white mb-2">
                    {impact.title}
                  </h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    {impact.description}
                  </p>
                  <div className="text-teal-400 font-bold text-lg">
                    {impact.metric}
                  </div>
                </GlassCard>
              )
            })}
          </div>

          {/* Success Metric */}
          <div className="text-center animate-on-scroll">
            <GlassCard className="p-8 max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <h3 className="text-2xl font-heading font-bold text-white">
                    Proven Results
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    Our AI solutions have helped clients achieve up to a 30% cost reduction 
                    and a 20% increase in revenue through data-driven strategies.
                  </p>
                </div>
                <div className="text-center">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <div className="text-4xl font-bold text-teal-400 mb-2">30%</div>
                      <div className="text-gray-300">Cost Reduction</div>
                    </div>
                    <div>
                      <div className="text-4xl font-bold text-teal-400 mb-2">20%</div>
                      <div className="text-gray-300">Revenue Increase</div>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-teal-500 to-teal-400 relative overflow-hidden">
        <div className="absolute inset-0 bg-navy-900/10" />
        
        <div className="relative container-custom text-center">
          <div className="max-w-4xl mx-auto animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Harness the Power of AI
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Ready to transform your business with intelligent automation and data-driven insights?
            </p>
            <button className="bg-navy-900 hover:bg-navy-800 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105">
              Contact Us for a Data Deep-Dive
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AIDataSolutions
