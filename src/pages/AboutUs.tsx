import React, { useEffect } from 'react'
import { Users, Award, Globe, Heart, Target, Shield, Star, ArrowRight, Mail, Linkedin } from 'lucide-react'
import GlassCard from '../components/GlassCard'

const AboutUs = () => {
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

  const values = [
    {
      icon: Star,
      title: 'Innovation',
      description: 'Constantly adopting and integrating the latest technologies to deliver cutting-edge solutions that keep our clients ahead of the curve.'
    },
    {
      icon: Target,
      title: 'Customer Success',
      description: 'Prioritizing our clients\' goals and delivering measurable results that drive real business growth and transformation.'
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'Upholding the highest standards of honesty and transparency in all our relationships and business practices.'
    },
    {
      icon: Heart,
      title: 'Craft',
      description: 'A deep respect for quality in everything we build and deliver, ensuring excellence in every detail of our work.'
    }
  ]

  const teamMembers = [
    {
      name: 'John Smith',
      role: 'Chief Executive Officer',
      bio: 'With over 15 years in the tech industry, John leads ISOM with a vision for integrated solutions and sustainable growth. His expertise spans from enterprise software to emerging technologies.',
      image: 'john-smith',
      social: {
        linkedin: '#',
        email: 'john@isom.tech'
      }
    },
    {
      name: 'Emily Johnson',
      role: 'Chief Technology Officer',
      bio: 'Emily oversees our technology roadmap, ensuring we stay ahead of industry trends and deliver cutting-edge solutions. She brings deep expertise in AI, IoT, and cloud architecture.',
      image: 'emily-johnson',
      social: {
        linkedin: '#',
        email: 'emily@isom.tech'
      }
    }
  ]

  const milestones = [
    { year: '2020', event: 'ISOM Founded in Mogadishu' },
    { year: '2021', event: 'Joined Arolax Global Network' },
    { year: '2022', event: 'Launched AI Solutions Division' },
    { year: '2023', event: 'Expanded IoT Services' },
    { year: '2024', event: 'Regional Leadership in Tech Solutions' },
    { year: '2025', event: 'Advancing Smart Systems Integration' }
  ]

  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '25+', label: 'Happy Clients' },
    { number: '5+', label: 'Years of Excellence' },
    { number: '3', label: 'Core Service Areas' }
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center animated-gradient">
        <div className="absolute inset-0 network-bg opacity-30" />
        
        <div className="relative container-custom">
          <div className="max-w-4xl mx-auto text-center animate-on-scroll">
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight">
              <span className="text-gradient">Local Experts,</span> Global Network
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 leading-relaxed mb-8">
              Connecting East Africa with world-class technology solutions through innovation, integrity, and expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding bg-navy-800/30 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/20 to-navy-800/40" />
        
        <div className="relative container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-on-scroll">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-8">
                Our <span className="text-gradient">Story</span>
              </h2>
              <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                <p>
                  ISOM began in Mogadishu with a simple idea: modern technology should be understandable, 
                  reliable, and built for the communities it serves. Today, as a proud part of the Arolax 
                  global family of agencies, we deliver projects across hospitality, healthcare, education, and government.
                </p>
                <p>
                  We blend disciplined engineering with creative passion, because systems matter most when 
                  people use them with confidence. Our team combines local expertise with global best practices 
                  to deliver solutions that truly work for East African businesses.
                </p>
                <p>
                  From smart building systems in Mogadishu to AI-powered applications serving the diaspora, 
                  we're building the future of technology in Somalia and beyond.
                </p>
              </div>
            </div>
            
            <div className="animate-on-scroll">
              <GlassCard className="p-8">
                <h3 className="text-2xl font-heading font-bold text-white mb-6">Company Milestones</h3>
                <div className="space-y-4">
                  {milestones.map((milestone, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-400 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-navy-900 font-bold text-sm">{milestone.year}</span>
                      </div>
                      <p className="text-gray-300">{milestone.event}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="section-padding bg-gradient-to-r from-navy-900 to-navy-800">
        <div className="container-custom">
          {/* Mission */}
          <div className="text-center mb-20 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-8">
              Our <span className="text-gradient">Mission</span>
            </h2>
            <GlassCard className="p-8 md:p-12 max-w-4xl mx-auto">
              <p className="text-xl md:text-2xl text-gray-200 leading-relaxed italic">
                "To deliver advanced, intelligent solutions that empower organizations in Somalia and East Africa 
                to optimize operations, boost efficiency, and accelerate growth through innovative technology."
              </p>
            </GlassCard>
          </div>

          {/* Values */}
          <div className="animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-12 text-center">
              Our <span className="text-gradient">Values</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <GlassCard key={index} className="p-8 text-center group">
                    <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-400 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="text-navy-900" size={32} />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-white mb-4">
                      {value.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed text-sm">
                      {value.description}
                    </p>
                  </GlassCard>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Team Introduction */}
      <section className="section-padding bg-navy-800/50 relative">
        <div className="absolute inset-0">
          <div className="network-bg opacity-20" />
        </div>
        
        <div className="relative container-custom">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Meet Our <span className="text-gradient">Leadership Team</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Experienced leaders driving innovation and excellence in technology solutions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-on-scroll">
            {teamMembers.map((member, index) => (
              <GlassCard key={index} className="group">
                <div className="p-8">
                  {/* Avatar Placeholder */}
                  <div className="w-24 h-24 bg-gradient-to-br from-teal-500 to-teal-400 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-105 transition-transform duration-300">
                    <Users className="text-navy-900" size={40} />
                  </div>
                  
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-heading font-bold text-white mb-2">
                      {member.name}
                    </h3>
                    <p className="text-teal-400 font-semibold mb-4">
                      {member.role}
                    </p>
                  </div>
                  
                  <p className="text-gray-300 leading-relaxed mb-6 text-center">
                    {member.bio}
                  </p>
                  
                  <div className="flex justify-center space-x-4">
                    <a 
                      href={member.social.linkedin}
                      className="glass glass-hover p-3 text-teal-400 hover:text-white"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={20} />
                    </a>
                    <a 
                      href={`mailto:${member.social.email}`}
                      className="glass glass-hover p-3 text-teal-400 hover:text-white"
                      aria-label="Email"
                    >
                      <Mail size={20} />
                    </a>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="section-padding bg-navy-900">
        <div className="container-custom">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              ISOM by the <span className="text-gradient">Numbers</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our track record of delivering exceptional technology solutions
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 animate-on-scroll">
            {stats.map((stat, index) => (
              <GlassCard key={index} className="p-8 text-center group">
                <div className="text-4xl md:text-5xl font-bold text-teal-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <p className="text-gray-300 font-medium text-lg">
                  {stat.label}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Global Network */}
      <section className="section-padding bg-gradient-to-r from-navy-900 to-navy-800">
        <div className="container-custom">
          <div className="text-center animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-8">
              Part of the <span className="text-gradient">Arolax Global Network</span>
            </h2>
            <GlassCard className="p-8 md:p-12 max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-400 rounded-2xl flex items-center justify-center mx-auto lg:mx-0 mb-6">
                    <Globe className="text-navy-900" size={40} />
                  </div>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    As a member of the Arolax family, we combine local expertise with global best practices, 
                    giving our clients access to world-class resources and international standards while 
                    maintaining our deep understanding of the East African market.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-teal-400 rounded-full" />
                    <span className="text-gray-300">Global best practices</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-teal-400 rounded-full" />
                    <span className="text-gray-300">International quality standards</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-teal-400 rounded-full" />
                    <span className="text-gray-300">Local market expertise</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-teal-400 rounded-full" />
                    <span className="text-gray-300">Extended support network</span>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* CTAs */}
      <section className="section-padding bg-gradient-to-r from-teal-500 to-teal-400 relative overflow-hidden">
        <div className="absolute inset-0 bg-navy-900/10" />
        
        <div className="relative container-custom">
          <div className="text-center animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-8">
              Ready to Work Together?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              Join us on our journey to transform East Africa through innovative technology solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="bg-navy-900 hover:bg-navy-800 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                Work With Us
              </button>
              <button className="glass glass-hover text-white px-8 py-4 rounded-xl font-semibold text-lg border-white/30">
                Join Our Journey
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutUs
