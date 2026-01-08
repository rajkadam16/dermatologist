'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/Button';
import { SectionContainer } from '@/components/SectionContainer';
import { ServiceCard } from '@/components/ServiceCard';
import { TestimonialCard } from '@/components/TestimonialCard';
import { BackToTop } from '@/components/BackToTop';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 bg-gradient-to-br from-[#E8F4F8] via-white to-[#F0F8F4] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#A8D5BA] rounded-full filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#4A90E2] rounded-full filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <div className="inline-block mb-4 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-[#4A90E2] font-semibold text-sm shadow-sm">
                ✨ Trusted by 10,000+ Happy Patients
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-[#2D3748] mb-6 leading-tight">
                Your Skin Deserves
                <span className="block bg-gradient-to-r from-[#4A90E2] to-[#A8D5BA] bg-clip-text text-transparent">
                  Expert Care
                </span>
              </h1>
              <p className="text-xl text-[#4A5568] mb-8 leading-relaxed">
                Advanced dermatological treatments with certified specialists. Experience the perfect blend of medical expertise and personalized care for radiant, healthy skin.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="primary" size="lg" href="#contact">
                  Book Your Consultation
                </Button>
                <Button variant="outline" size="lg" href="#services">
                  Explore Services
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-12 grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#4A90E2]">15+</div>
                  <div className="text-sm text-[#4A5568]">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#4A90E2]">10K+</div>
                  <div className="text-sm text-[#4A5568]">Happy Patients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#4A90E2]">98%</div>
                  <div className="text-sm text-[#4A5568]">Success Rate</div>
                </div>
              </div>
            </div>

            <div className="relative animate-slide-in-right">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                <div className="aspect-square bg-gradient-to-br from-[#4A90E2] to-[#A8D5BA] flex items-center justify-center">
                  <svg className="w-64 h-64 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white rounded-2xl shadow-xl p-4 animate-pulse-soft">
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#4A90E2]">4.9★</div>
                    <div className="text-xs text-[#4A5568]">Patient Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certification Badges Section */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-sm font-semibold text-[#4A5568] uppercase tracking-wide">Certified & Accredited By</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
            <div className="glass-card px-6 py-4 rounded-xl hover-glow transition-all duration-300">
              <div className="text-center">
                <svg className="w-12 h-12 mx-auto mb-2 text-[#4A90E2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <p className="text-xs font-semibold text-[#2D3748]">Board Certified</p>
              </div>
            </div>
            <div className="glass-card px-6 py-4 rounded-xl hover-glow transition-all duration-300">
              <div className="text-center">
                <svg className="w-12 h-12 mx-auto mb-2 text-[#4A90E2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <p className="text-xs font-semibold text-[#2D3748]">AAD Member</p>
              </div>
            </div>
            <div className="glass-card px-6 py-4 rounded-xl hover-glow transition-all duration-300">
              <div className="text-center">
                <svg className="w-12 h-12 mx-auto mb-2 text-[#4A90E2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <p className="text-xs font-semibold text-[#2D3748]">FDA Approved</p>
              </div>
            </div>
            <div className="glass-card px-6 py-4 rounded-xl hover-glow transition-all duration-300">
              <div className="text-center">
                <svg className="w-12 h-12 mx-auto mb-2 text-[#4A90E2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <p className="text-xs font-semibold text-[#2D3748]">ISO Certified</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Doctor Section */}
      <SectionContainer id="about" background="white" className="py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/5] bg-gradient-to-br from-[#E8F4F8] to-[#F0F8F4] rounded-3xl overflow-hidden shadow-xl">
              <div className="w-full h-full flex items-center justify-center">
                <svg className="w-48 h-48 text-[#4A90E2] opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#4A90E2] to-[#A8D5BA] rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-[#2D3748]">Board Certified</div>
                  <div className="text-sm text-[#4A5568]">Dermatologist</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="inline-block mb-4 px-4 py-2 bg-[#E8F4F8] rounded-full text-[#4A90E2] font-semibold text-sm">
              Meet Your Specialist
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2D3748] mb-6">
              Dr. Sarah Mitchell, MD
            </h2>
            <p className="text-lg text-[#4A5568] mb-6 leading-relaxed">
              With over 15 years of dedicated experience in dermatology, Dr. Mitchell has transformed the lives of thousands of patients through advanced skin treatments and personalized care.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start">
                <div className="w-6 h-6 bg-[#A8D5BA] rounded-full flex items-center justify-center mr-3 mt-1">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-[#2D3748]">Board Certified Dermatologist</h3>
                  <p className="text-[#4A5568]">American Board of Dermatology</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-6 h-6 bg-[#A8D5BA] rounded-full flex items-center justify-center mr-3 mt-1">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-[#2D3748]">Fellowship in Cosmetic Dermatology</h3>
                  <p className="text-[#4A5568]">Harvard Medical School</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-6 h-6 bg-[#A8D5BA] rounded-full flex items-center justify-center mr-3 mt-1">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-[#2D3748]">Published Researcher</h3>
                  <p className="text-[#4A5568]">20+ peer-reviewed publications</p>
                </div>
              </div>
            </div>

            <Button variant="primary" size="md" href="#contact">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </SectionContainer>

      {/* Services Section */}
      <SectionContainer id="services" background="gray" className="py-20">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-white rounded-full text-[#4A90E2] font-semibold text-sm shadow-sm">
            Our Expertise
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2D3748] mb-6">
            Comprehensive Skin Care Services
          </h2>
          <p className="text-xl text-[#4A5568] max-w-3xl mx-auto">
            From medical treatments to cosmetic enhancements, we offer a complete range of dermatological services tailored to your unique needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceCard
            icon={
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            title="Acne Treatment"
            description="Advanced solutions for acne and acne scarring using the latest medical-grade treatments and personalized care plans."
          />

          <ServiceCard
            icon={
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            }
            title="Hair Fall Treatment"
            description="Comprehensive hair restoration therapies including PRP, mesotherapy, and FDA-approved medications for lasting results."
          />

          <ServiceCard
            icon={
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            }
            title="Skin Brightening"
            description="Safe and effective skin lightening treatments using advanced technology for even-toned, radiant complexion."
          />

          <ServiceCard
            icon={
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            }
            title="Laser Treatment"
            description="State-of-the-art laser therapies for hair removal, pigmentation, scars, and skin rejuvenation with minimal downtime."
          />

          <ServiceCard
            icon={
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            title="Anti-Aging"
            description="Comprehensive anti-aging solutions including Botox, fillers, and skin tightening for youthful, natural-looking results."
          />

          <ServiceCard
            icon={
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            }
            title="Cosmetic Procedures"
            description="Expert cosmetic dermatology including chemical peels, microneedling, and advanced facial treatments."
          />
        </div>
      </SectionContainer>

      {/* Why Choose Us Section */}
      <SectionContainer id="why-choose" background="white" className="py-20">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-[#E8F4F8] rounded-full text-[#4A90E2] font-semibold text-sm">
            Why DermaCare
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2D3748] mb-6">
            Excellence in Every Detail
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-br from-[#4A90E2] to-[#357ABD] rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-[#2D3748] mb-3">Certified Experts</h3>
            <p className="text-[#4A5568]">Board-certified dermatologists with international training and expertise</p>
          </div>

          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-br from-[#A8D5BA] to-[#8BC5A0] rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-[#2D3748] mb-3">Advanced Technology</h3>
            <p className="text-[#4A5568]">Latest FDA-approved equipment and cutting-edge treatment protocols</p>
          </div>

          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-br from-[#4A90E2] to-[#357ABD] rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-[#2D3748] mb-3">Safe & Hygienic</h3>
            <p className="text-[#4A5568]">Hospital-grade sterilization and strict safety protocols for your protection</p>
          </div>

          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-br from-[#A8D5BA] to-[#8BC5A0] rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-[#2D3748] mb-3">10,000+ Happy Patients</h3>
            <p className="text-[#4A5568]">Trusted by thousands for exceptional results and compassionate care</p>
          </div>
        </div>
      </SectionContainer>

      {/* Testimonials Section */}
      <SectionContainer id="testimonials" background="gradient" className="py-20">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-white rounded-full text-[#4A90E2] font-semibold text-sm shadow-sm">
            Patient Stories
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2D3748] mb-6">
            Real Results, Real Happiness
          </h2>
          <p className="text-xl text-[#4A5568] max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our patients have to say about their transformative experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <TestimonialCard
            name="Emily Rodriguez"
            treatment="Acne Treatment"
            rating={5}
            review="Dr. Mitchell completely transformed my skin! After struggling with acne for years, her personalized treatment plan gave me the clear, confident skin I always wanted. Highly recommend!"
          />

          <TestimonialCard
            name="Michael Chen"
            treatment="Hair Restoration"
            rating={5}
            review="The PRP treatment for hair loss exceeded my expectations. Professional staff, advanced technology, and visible results within months. Best decision I've made!"
          />

          <TestimonialCard
            name="Sarah Johnson"
            treatment="Laser Treatment"
            rating={5}
            review="Amazing experience! The laser treatment was painless and the results are incredible. My skin looks years younger. The clinic is spotless and the staff is wonderful."
          />

          <TestimonialCard
            name="David Park"
            treatment="Anti-Aging"
            rating={5}
            review="Dr. Mitchell's expertise in anti-aging treatments is unmatched. Natural-looking results with Botox and fillers. I look refreshed, not overdone. Couldn't be happier!"
          />

          <TestimonialCard
            name="Lisa Thompson"
            treatment="Skin Brightening"
            rating={5}
            review="My skin tone is now even and radiant! The treatment was safe, effective, and the results are long-lasting. Thank you for giving me my confidence back!"
          />

          <TestimonialCard
            name="James Wilson"
            treatment="Chemical Peel"
            rating={5}
            review="Professional, caring, and results-driven. The chemical peel improved my skin texture dramatically. The entire team makes you feel comfortable and valued."
          />
        </div>
      </SectionContainer>

      {/* Contact/Appointment Section */}
      <SectionContainer id="contact" background="white" className="py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="inline-block mb-4 px-4 py-2 bg-[#E8F4F8] rounded-full text-[#4A90E2] font-semibold text-sm">
              Get In Touch
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2D3748] mb-6">
              Start Your Journey to Beautiful Skin
            </h2>
            <p className="text-lg text-[#4A5568] mb-8">
              Ready to transform your skin? Book a consultation with Dr. Mitchell and discover personalized solutions for your unique skin concerns.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-[#E8F4F8] rounded-xl flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-[#4A90E2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-[#2D3748] mb-1">Phone</h3>
                  <p className="text-[#4A5568]">+1 (555) 123-4567</p>
                  <p className="text-sm text-[#4A90E2] mt-1">Mon-Sat: 9:00 AM - 7:00 PM</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-[#E8F4F8] rounded-xl flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-[#4A90E2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-[#2D3748] mb-1">Address</h3>
                  <p className="text-[#4A5568]">123 Medical Plaza, Healthcare District<br />City, State 12345</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-[#E8F4F8] rounded-xl flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-[#4A90E2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-[#2D3748] mb-1">Email</h3>
                  <p className="text-[#4A5568]">info@dermacare.com</p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/15551234567"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-[#25D366] text-white font-semibold rounded-full hover:bg-[#20BA5A] transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us Now
            </a>
          </div>

          <div className="bg-gradient-to-br from-[#E8F4F8] to-[#F0F8F4] rounded-3xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-[#2D3748] mb-6">Book Your Consultation</h3>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-[#2D3748] mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#4A90E2] focus:ring-2 focus:ring-[#4A90E2]/20 outline-none transition-all"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-[#2D3748] mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#4A90E2] focus:ring-2 focus:ring-[#4A90E2]/20 outline-none transition-all"
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-[#2D3748] mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#4A90E2] focus:ring-2 focus:ring-[#4A90E2]/20 outline-none transition-all"
                  placeholder="+1 (555) 123-4567"
                  required
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-[#2D3748] mb-2">
                  Service Interested In
                </label>
                <select
                  id="service"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#4A90E2] focus:ring-2 focus:ring-[#4A90E2]/20 outline-none transition-all"
                >
                  <option>Select a service</option>
                  <option>Acne Treatment</option>
                  <option>Hair Fall Treatment</option>
                  <option>Skin Brightening</option>
                  <option>Laser Treatment</option>
                  <option>Anti-Aging</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-[#2D3748] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#4A90E2] focus:ring-2 focus:ring-[#4A90E2]/20 outline-none transition-all resize-none"
                  placeholder="Tell us about your skin concerns..."
                ></textarea>
              </div>

              <Button variant="primary" size="lg" className="w-full">
                Book Appointment
              </Button>
            </form>
          </div>
        </div>
      </SectionContainer>

      <Footer />
      <BackToTop />
    </main>
  );
}
