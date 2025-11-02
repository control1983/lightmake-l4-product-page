import React from 'react'
import { Mail, Phone, Download, ArrowRight, CheckCircle, Shield, Truck, Clock } from 'lucide-react'

const CallToAction: React.FC = () => {
  const contactOptions = [
    {
      icon: <Mail size={32} />,
      title: "Contact Sales",
      description: "Get personalized pricing and configuration assistance from our experts",
      action: "sales@lightmake.com",
      buttonText: "Send Email",
      trustSignal: {
        icon: <Shield size={16} />,
        text: "3-Year Warranty Included"
      }
    },
    {
      icon: <Phone size={32} />,
      title: "Request Demo",
      description: "Schedule a live demonstration of the Lightmake L4 capabilities",
      action: "+1 (555) 123-4567",
      buttonText: "Schedule Call",
      trustSignal: {
        icon: <Truck size={16} />,
        text: "Free Shipping (Continental US)"
      }
    },
    {
      icon: <Download size={32} />,
      title: "Download Resources",
      description: "Access technical specifications, case studies, and comparison guides",
      action: "Documentation Library",
      buttonText: "Browse Resources",
      trustSignal: {
        icon: <Clock size={16} />,
        text: "<2 Hour Response Time"
      }
    }
  ]

  const benefits = [
    "4-Head simultaneous printing system",
    "Semiconductor-grade linear motors",
    "0.02mm ultra-precision capability", 
    "5x faster production speed",
    "AI-powered monitoring and maintenance",
    "Professional support and training"
  ]

  return (
    <section id="contact" className="section-large relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pure-black via-near-black to-dark-surface"></div>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, var(--color-accent-primary) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <div className="container relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Main CTA */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-subtle border border-accent-primary/20 mb-6">
              <ArrowRight className="text-accent-primary" size={20} />
              <span className="text-accent-primary font-semibold">Ready to Transform Your Workflow?</span>
            </div>
            
            <h2 className="text-headline text-text-primary mb-6">
              Experience the Future of 3D Printing
            </h2>
            
            <p className="text-body-large text-text-secondary max-w-4xl mx-auto mb-8">
              Join industry leaders worldwide who have revolutionized their production workflows 
              with the Lightmake L4. From rapid prototyping to mass production, 
              unlock unprecedented speed, precision, and reliability.
            </p>

            {/* Primary CTA Button */}
            <button 
              onClick={() => {
                const element = document.getElementById('pricing')
                if (element) element.scrollIntoView({ behavior: 'smooth' })
              }}
              className="btn btn-primary text-lg px-12 py-4 mb-4 glow inline-flex items-center gap-2"
            >
              Get Started Today
              <ArrowRight size={20} />
            </button>

            {/* Trust Signals Below Primary CTA (NEW) */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-text-secondary mb-8">
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-trust-blue" />
                <span>60-Day Money-Back Guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-trust-blue" />
                <span>0% APR Financing Available</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck size={16} className="text-trust-blue" />
                <span>Free Shipping (Continental US)</span>
              </div>
            </div>
          </div>

          {/* Contact Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {contactOptions.map((option, index) => (
              <div key={index} className="card group hover:scale-105 transition-all duration-300">
                <div className="text-accent-primary mb-4 glow-subtle">
                  {option.icon}
                </div>
                
                {/* Trust Signal */}
                <div className="flex items-center gap-2 mb-4 text-trust-blue text-xs">
                  {option.trustSignal.icon}
                  <span>{option.trustSignal.text}</span>
                </div>
                
                <h3 className="text-subhead text-text-primary mb-3">
                  {option.title}
                </h3>
                
                <p className="text-text-secondary mb-4">
                  {option.description}
                </p>
                
                <div className="mb-6">
                  <div className="text-accent-primary font-semibold">
                    {option.action}
                  </div>
                </div>
                
                <button className="btn btn-secondary w-full">
                  {option.buttonText}
                </button>
              </div>
            ))}
          </div>

          {/* Money-Back Guarantee Banner (NEW) */}
          <div className="bg-neutral-900 border-t-4 border-warning-400 rounded-lg p-6 mb-12 text-center">
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <Shield size={24} className="text-warning-400" />
              <span className="text-lg font-semibold text-text-primary">
                60-Day Money-Back Guarantee
              </span>
              <span className="text-text-secondary">•</span>
              <span className="text-text-secondary">
                No Questions Asked
              </span>
            </div>
          </div>

          {/* Benefits Checklist */}
          <div className="card bg-gradient-to-r from-dark-surface to-hover-surface border-accent-primary/30">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-subhead text-text-primary mb-6">
                  Why Choose Lightmake L4?
                </h3>
                
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle size={20} className="text-success-400 flex-shrink-0" />
                      <span className="text-text-secondary">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="text-center lg:text-right">
                <div className="text-4xl font-bold text-accent-primary mb-2">
                  500+
                </div>
                <div className="text-text-primary font-semibold mb-2">
                  Satisfied Customers
                </div>
                <div className="text-text-secondary mb-6">
                  Trusted by industry leaders worldwide
                </div>
                
                <div className="flex gap-4 justify-center lg:justify-end">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-success-400">99.8%</div>
                    <div className="text-text-secondary text-sm">Uptime</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent-primary">24/7</div>
                    <div className="text-text-secondary text-sm">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="text-center mt-20">
            <div className="space-y-4">
              <p className="text-text-secondary">
                Have questions? Our technical experts are here to help you choose 
                the perfect configuration for your specific needs.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => {
                    const element = document.getElementById('contact')
                    if (element) element.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="btn btn-ghost"
                >
                  Schedule Consultation
                </button>
                <button 
                  onClick={() => {
                    const element = document.getElementById('pricing')
                    if (element) element.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="btn btn-ghost"
                >
                  View Pricing
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ambient Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-accent-primary/5 blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent-primary/5 blur-3xl"></div>
    </section>
  )
}

export default CallToAction
