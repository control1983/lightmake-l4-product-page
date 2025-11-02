import React, { useEffect, useState } from 'react'
import { ChevronDown, Play, Star, Award, Globe, Shield, Truck, Clock } from 'lucide-react'

const HeroSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const renderStars = () => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} size={16} className="fill-trust-social-gold text-trust-social-gold" />
    ))
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Pure Black Background */}
      <div className="absolute inset-0 bg-pure-black"></div>
      
      {/* Background Pattern (Subtle) */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, var(--color-accent-primary) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container relative z-10">
        <div className="text-center max-w-6xl mx-auto">
          {/* Hero Image */}
          <div className={`mb-8 transition-all duration-1000 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}>
            <img 
              src="/l4_hero_main_v2.png" 
              alt="Lightmake L4 3D Printer" 
              className="w-full max-w-4xl mx-auto glow-subtle"
              style={{ filter: 'drop-shadow(0 0 40px rgba(59, 130, 246, 0.3))' }}
            />
          </div>

          {/* Hero Content */}
          <div className={`space-y-6 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <h1 className="text-hero text-text-primary leading-tight">
              Lightmake L4
            </h1>
            
            <div className="text-body-large text-text-secondary max-w-3xl mx-auto">
              Revolutionary 4-Head 3D Printing with 
              <span className="text-accent-primary font-semibold"> Semiconductor-Grade Linear Motors</span> 
              delivering 
              <span className="text-accent-primary font-semibold"> 0.02mm precision</span> 
              at 
              <span className="text-accent-primary font-semibold"> 1000mm/s</span> per head.
            </div>

            {/* Trust Badge Cluster (NEW) */}
            <div className="flex flex-wrap justify-center items-center gap-4 py-4">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-border-trust bg-accent-subtle text-badge text-trust-blue">
                <Globe size={12} />
                <span>500+ Installations</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-border-trust bg-accent-subtle text-badge text-trust-blue">
                <Globe size={12} />
                <span>50+ Countries</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-border-trust bg-accent-subtle text-badge text-trust-blue">
                <Award size={12} />
                <span>ISO 9001 Certified</span>
              </div>
            </div>

            {/* Social Proof Widget (NEW) */}
            <div className="flex items-center justify-center gap-2 py-2">
              <div className="flex gap-0.5">
                {renderStars()}
              </div>
              <span className="text-sm text-text-secondary">
                4.8/5 rating (156 reviews)
              </span>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 my-8 max-w-4xl mx-auto">
              <div className="card text-center">
                <div className="text-accent-primary text-2xl font-bold">4x</div>
                <div className="text-text-secondary text-sm">Faster Production</div>
              </div>
              <div className="card text-center">
                <div className="text-accent-primary text-2xl font-bold">0.02mm</div>
                <div className="text-text-secondary text-sm">Ultra Precision</div>
              </div>
              <div className="card text-center">
                <div className="text-accent-primary text-2xl font-bold">1000mm/s</div>
                <div className="text-text-secondary text-sm">Per Head Speed</div>
              </div>
              <div className="card text-center">
                <div className="text-accent-primary text-2xl font-bold">400×400×400mm</div>
                <div className="text-text-secondary text-sm">Build Volume</div>
              </div>
            </div>

            {/* Call-to-Action Buttons - Enhanced with 4th CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap">
              <button 
                onClick={() => scrollToSection('technology')}
                className="btn btn-primary text-lg px-8 py-4"
              >
                Explore Technology
              </button>
              
              <button 
                onClick={() => scrollToSection('pricing')}
                className="btn btn-secondary text-lg px-8 py-4"
              >
                See Pricing
              </button>
              
              <button 
                onClick={() => scrollToSection('specifications')}
                className="btn btn-secondary text-lg px-8 py-4"
              >
                View Specifications
              </button>
              
              <button 
                onClick={() => scrollToSection('gallery')}
                className="btn btn-ghost flex items-center gap-2 text-lg px-8 py-4"
              >
                <Play size={20} />
                Watch Demo
              </button>
            </div>

            {/* Trust Signals Below Hero CTAs (NEW) */}
            <div className="flex flex-wrap justify-center items-center gap-4 text-xs text-text-tertiary mt-6">
              <div className="flex items-center gap-1">
                <Shield size={14} className="text-trust-blue" />
                <span>60-Day Money-Back Guarantee</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Star size={14} className="text-trust-social-gold" />
                <span>0% APR Available</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Globe size={14} className="text-trust-blue" />
                <span>Free Shipping</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button 
          onClick={() => scrollToSection('highlights')}
          className="p-2 rounded-full border border-border-subtle hover:border-accent-primary transition-colors"
        >
          <ChevronDown size={24} className="text-text-secondary" />
        </button>
      </div>

      {/* Ambient Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-accent-primary/10 blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent-primary/10 blur-3xl"></div>
    </section>
  )
}

export default HeroSection
