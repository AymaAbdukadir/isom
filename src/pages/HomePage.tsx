import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Shield,
  Globe,
  Zap,
  Users,
  Award,
  CheckCircle,
  Star,
} from "lucide-react";
import GlassCard from "../components/GlassCard";
import TypeWriter from "../components/TypeWriter";
import ParticleSystem from "../components/ParticleSystem";
import MouseTracker from "../components/MouseTracker";
import AnimatedIcon from "../components/AnimatedIcon";

const HomePage = () => {
  // Typewriter text variations for hero section
 const heroTexts = [
  "Where Vision Meets Precision.",
  "At iSom Digital Solutions ", 
  "we understand that your website",
  "is the cornerstone of your digital identity.",
  "We build powerful professional, and seamless online presences",
  "that help Somali businesses thrive in a competitive marketplace."
];

  useEffect(() => {
    // Add scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-fade-in-up");
        }
      });
    }, observerOptions);

    const animateElements = document.querySelectorAll(".animate-on-scroll");
    animateElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className='overflow-hidden relative'>
      <MouseTracker />

      {/* Hero Section */}
      <section className='relative min-h-screen flex items-center justify-center animated-gradient'>
        <ParticleSystem particleCount={60} className='opacity-60' />

        <div className='relative z-10 container-custom text-center'>
          <div className='max-w-4xl mx-auto space-y-8 pt-24 md:pt-28 lg:pt-32'>
            {/* Main headline with typewriter effect */}
            <h1 className='text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight text-center min-h-[240px] md:min-h-[280px] lg:min-h-[320px] flex items-center justify-center'>
              <TypeWriter
                texts={heroTexts}
                className='text-gradient block'
                typingSpeed={80}
                deletingSpeed={40}
                pauseDuration={2500}
              />
            </h1>

            {/* Sub-headline */}
            <p className='text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed'>
              From connected buildings and conference rooms to high-performance
              websites and Somali-aware AI. We plan, build, and support
              technology that simply works.
            </p>

            {/* CTA Buttons */}
            <div className='flex flex-col sm:flex-row gap-6 justify-center items-center pt-8'>
              <button className='group bg-teal-500 hover:bg-teal-400 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl'>
                <span className='flex items-center space-x-2'>
                  <span>Discover Our Services</span>
                  <ArrowRight
                    className='group-hover:translate-x-1 transition-transform'
                    size={20}
                  />
                </span>
              </button>

              <button className='group glass glass-hover text-white px-8 py-4 rounded-xl font-semibold text-lg border-white/20'>
                <span className='flex items-center space-x-2'>
                  <span>Contact Us Today</span>
                  <ArrowRight
                    className='group-hover:translate-x-1 transition-transform'
                    size={20}
                  />
                </span>
              </button>
            </div>

            {/* Trust indicators */}
            <div className='pt-12 mb-16 animate-on-scroll'>
              <p className='text-gray-300 text-sm uppercase tracking-wider mb-6'>
                Trusted by Leading Organizations
              </p>
              <div className='flex flex-wrap justify-center items-center gap-4'>
                <div className='glass px-6 py-3 text-white font-semibold hover:bg-glass-light hover:scale-105 transition-all duration-300'>
                  TechCorp
                </div>
                <div className='glass px-6 py-3 text-white font-semibold hover:bg-glass-light hover:scale-105 transition-all duration-300'>
                  Global Hotels
                </div>
                <div className='glass px-6 py-3 text-white font-semibold hover:bg-glass-light hover:scale-105 transition-all duration-300'>
                  Government Agencies
                </div>
                <div className='glass px-6 py-3 text-white font-semibold hover:bg-glass-light hover:scale-105 transition-all duration-300'>
                  Healthcare Leaders
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className='absolute bottom-8 left-1/2 transform -translate-x-1/2'>
          <div className='w-6 h-10 border-2 border-white/30 rounded-full flex justify-center'>
            <div className='w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce' />
          </div>
        </div>
      </section>

      {/* Our Expertise Section */}
      <section className='section-padding bg-navy-800/30 relative'>
        <ParticleSystem particleCount={30} className='opacity-30' />
        <div className='absolute inset-0 bg-gradient-to-b from-navy-900/50 to-navy-800/50' />

        <div className='relative container-custom'>
          <div className='text-center mb-16 animate-on-scroll'>
            <h2 className='text-4xl md:text-5xl font-heading font-bold text-white mb-6'>
              Your Digital Partner
              <span className='text-gradient'> in Mogadishu</span>
            </h2>
            <p className='text-xl text-justify capitalize text-gray-300 max-w-4xl mx-auto leading-relaxed'>
              We blend innovation with functionality to deliver transformative digital experiences. Our process is transparent and tailored, ensuring a final product that's not just visually appealing but also functionally robust and aligned with your business goals. Welcome to iSom Digital Solutions
            </p>
          </div>

          {/* Service Cards Grid */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 animate-on-scroll'>
            {/* Smart Systems & IoT */}
            <GlassCard className='p-8 group hover:shadow-teal-400/10'>
              <div className='space-y-6'>
                <div className='w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-400 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300'>
                  <AnimatedIcon
                    Icon={Shield}
                    size={32}
                    hoverEffect='pulse'
                    className='text-navy-900'
                  />
                </div>
                <div>
                  <h3 className='text-2xl font-heading font-bold text-white mb-4'>
                    Intelligent Infrastructure & IoT
                  </h3>
                  <p className='text-gray-300 leading-relaxed mb-6'>
                    Transform your operations with integrated security, AV, and
                    building management systems that provide real-time insights
                    and enhance efficiency.
                  </p>
                  <Link
                    to='/smart-systems'
                    className='inline-flex items-center text-teal-400 hover:text-teal-300 font-semibold group-hover:translate-x-2 transition-all duration-300'
                  >
                    Learn More{" "}
                    <AnimatedIcon
                      Icon={ArrowRight}
                      size={16}
                      hoverEffect='scale'
                      className='ml-2'
                    />
                  </Link>
                </div>
              </div>
            </GlassCard>

            {/* Web Solutions */}
            <GlassCard className='p-8 group hover:shadow-teal-400/10'>
              <div className='space-y-6'>
                <div className='w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-400 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300'>
                  <AnimatedIcon
                    Icon={Globe}
                    size={32}
                    hoverEffect='rotate'
                    className='text-navy-900'
                  />
                </div>
                <div>
                  <h3 className='text-2xl font-heading font-bold text-white mb-4'>
                    Web Solutions & Digital Experiences
                  </h3>
                  <p className='text-gray-300 leading-relaxed mb-6'>
                    We craft stunning, user-friendly websites and applications
                    that captivate your audience, drive conversions, and grow
                    your brand.
                  </p>
                  <Link
                    to='/web-solutions'
                    className='inline-flex items-center text-teal-400 hover:text-teal-300 font-semibold group-hover:translate-x-2 transition-all duration-300'
                  >
                    Learn More{" "}
                    <AnimatedIcon
                      Icon={ArrowRight}
                      size={16}
                      hoverEffect='scale'
                      className='ml-2'
                    />
                  </Link>
                </div>
              </div>
            </GlassCard>

            {/* AI Services */}
            <GlassCard className='p-8 group hover:shadow-teal-400/10'>
              <div className='space-y-6'>
                <div className='w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-400 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300'>
                  <AnimatedIcon
                    Icon={Zap}
                    size={32}
                    hoverEffect='bounce'
                    className='text-navy-900'
                  />
                </div>
                <div>
                  <h3 className='text-2xl font-heading font-bold text-white mb-4'>
                    AI Services & Intelligent Automation
                  </h3>
                  <p className='text-gray-300 leading-relaxed mb-6'>
                    Leverage advanced AI, data analytics, and intelligent
                    automation to make informed decisions, streamline workflows,
                    and personalize user experiences.
                  </p>
                  <Link
                    to='/ai-solutions'
                    className='inline-flex items-center text-teal-400 hover:text-teal-300 font-semibold group-hover:translate-x-2 transition-all duration-300'
                  >
                    Learn More{" "}
                    <AnimatedIcon
                      Icon={ArrowRight}
                      size={16}
                      hoverEffect='scale'
                      className='ml-2'
                    />
                  </Link>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Client Testimonial Section */}
      <section className='section-padding bg-gradient-to-r from-navy-900 to-navy-800 relative overflow-hidden'>
        <ParticleSystem particleCount={25} className='opacity-20' />
        <div className='absolute inset-0'>
          <div className='network-bg opacity-40' />
        </div>

        <div className='relative container-custom'>
          <div className='text-center animate-on-scroll'>
            <h2 className='text-3xl md:text-4xl font-heading font-bold text-white mb-12'>
              Trusted by <span className='text-gradient'>Leading Brands</span>
            </h2>

            <div className='max-w-4xl mx-auto'>
              <GlassCard className='p-8 md:p-12'>
                <div className='flex justify-center mb-6'>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className='text-yellow-400 fill-current'
                      size={24}
                    />
                  ))}
                </div>
                <blockquote className='text-xl md:text-2xl text-white leading-relaxed mb-8 italic'>
                  "ISOM revolutionized our operational workflow with their IoT
                  solutions, resulting in a 30% increase in efficiency and a
                  significant reduction in downtime."
                </blockquote>
                <div className='text-center'>
                  <cite className='text-teal-400 font-semibold text-lg not-italic'>
                    — Jane Doe, CEO of TechCorp
                  </cite>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose ISOM Section */}
      <section className='section-padding bg-navy-800/50'>
        <div className='container-custom'>
          <div className='text-center mb-16 animate-on-scroll'>
            <h2 className='text-4xl md:text-5xl font-heading font-bold text-white mb-6'>
              <span className='text-gradient'>Local Experts,</span> Global
              Network
            </h2>
            <p className='text-xl text-gray-300 max-w-3xl mx-auto'>
              Experience the ISOM advantage with comprehensive solutions that
              deliver measurable results
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 animate-on-scroll'>
            {/* Feature 1 */}
            <div className='text-center group'>
              <div className='w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-400 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300'>
                <AnimatedIcon
                  Icon={Shield}
                  size={36}
                  hoverEffect='pulse'
                  className='text-navy-900'
                />
              </div>
              <h3 className='text-xl font-heading font-bold text-white mb-4'>
                Integrated Solutions
              </h3>
              <p className='text-gray-300 leading-relaxed'>
                Comprehensive services covering AI, web, and IoT under one roof
                for seamless project delivery.
              </p>
            </div>

            {/* Feature 2 */}
            <div className='text-center group'>
              <div className='w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-400 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300'>
                <AnimatedIcon
                  Icon={Users}
                  size={36}
                  hoverEffect='bounce'
                  className='text-navy-900'
                />
              </div>
              <h3 className='text-xl font-heading font-bold text-white mb-4'>
                Expert Team
              </h3>
              <p className='text-gray-300 leading-relaxed'>
                Skilled, certified professionals with deep industry experience
                in the Somali and East African markets.
              </p>
            </div>

            {/* Feature 3 */}
            <div className='text-center group'>
              <div className='w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-400 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300'>
                <AnimatedIcon
                  Icon={Award}
                  size={36}
                  hoverEffect='rotate'
                  className='text-navy-900'
                />
              </div>
              <h3 className='text-xl font-heading font-bold text-white mb-4'>
                Client-Centric Approach
              </h3>
              <p className='text-gray-300 leading-relaxed'>
                Tailored solutions designed to meet your unique business needs
                and deliver measurable outcomes.
              </p>
            </div>

            {/* Feature 4 */}
            <div className='text-center group'>
              <div className='w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-400 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300'>
                <AnimatedIcon
                  Icon={CheckCircle}
                  size={36}
                  hoverEffect='scale'
                  className='text-navy-900'
                />
              </div>
              <h3 className='text-xl font-heading font-bold text-white mb-4'>
                Continuous Support
              </h3>
              <p className='text-gray-300 leading-relaxed'>
                Dedicated 24/7 post-project support and SLAs to ensure your
                systems run flawlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='section-padding bg-gradient-to-r from-teal-500 to-teal-400 relative overflow-hidden'>
        <div className='absolute inset-0 bg-navy-900/10' />

        <div className='relative container-custom text-center'>
          <div className='max-w-4xl mx-auto animate-on-scroll'>
            <h2 className='text-4xl md:text-5xl font-heading font-bold text-white mb-6'>
              Ready to Transform Your Business?
            </h2>
            <p className='text-xl text-white/90 mb-8'>
              Let's discuss how ISOM can help you achieve your technology goals
              with our comprehensive solutions.
            </p>
            <div className='flex flex-col sm:flex-row gap-6 justify-center'>
              <button className='bg-navy-900 hover:bg-navy-800 text-white px-8 py-4 font-semibold text-lg transition-all duration-300 transform hover:scale-105 group'>
                <span className='flex items-center space-x-2'>
                  <span>Schedule a Consultation</span>
                  <AnimatedIcon
                    Icon={ArrowRight}
                    size={20}
                    hoverEffect='scale'
                    className='group-hover:translate-x-1 transition-transform'
                  />
                </span>
              </button>
              <button className='glass glass-hover text-white px-8 py-4 font-semibold text-lg border-white/30 group'>
                <span className='flex items-center space-x-2'>
                  <span>View Our Portfolio</span>
                  <AnimatedIcon
                    Icon={ArrowRight}
                    size={20}
                    hoverEffect='scale'
                    className='group-hover:translate-x-1 transition-transform'
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
