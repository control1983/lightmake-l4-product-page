import React from 'react'
import { Home, Factory, Users, ArrowRight } from 'lucide-react'

const ApplicationsShowcase: React.FC = () => {
  const applications = [
    {
      icon: <Home size={48} />,
      title: "Home Creators & Makers",
      subtitle: "Bring Ideas to Life",
      description: "Transform your creative vision into reality with professional-grade printing capabilities. Perfect for prototypes, custom parts, and small-batch production right from your home workshop.",
      image: "/home_scenario.png",
      features: [
        "Rapid prototyping and iteration",
        "Custom tool and part creation",
        "Small-batch production runs",
        "Educational projects and learning"
      ],
      useCase: "From concept to finished product in hours, not weeks"
    },
    {
      icon: <Factory size={48} />,
      title: "Industrial Production",
      subtitle: "Scale Manufacturing",
      description: "Revolutionize your production line with parallel 3D printing capabilities. Ideal for automotive, aerospace, electronics, and manufacturing industries requiring consistent, high-precision parts.",
      image: "/factory_scenario.png",
      features: [
        "Automated production workflows",
        "Quality control and monitoring",
        "Batch processing optimization",
        "Reduced material waste"
      ],
      useCase: "4x production throughput with semiconductor-grade precision"
    },
    {
      icon: <Users size={48} />,
      title: "Tech Enthusiasts",
      subtitle: "Push Boundaries",
      description: "Advanced makers and tech enthusiasts who demand the absolute best in precision, speed, and reliability. Experience cutting-edge technology that pushes the boundaries of what's possible.",
      image: "/geek_scenario.png",
      features: [
        "Custom material experimentation",
        "Complex geometry printing",
        "Performance optimization",
        "Community collaboration"
      ],
      useCase: "Master-level control with professional results"
    }
  ]

  return (
    <section id="applications" className="section-large">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-subtle border border-accent-primary/20 mb-6">
            <Factory className="text-accent-primary" size={20} />
            <span className="text-accent-primary font-semibold">Real-World Applications</span>
          </div>
          
          <h2 className="text-headline text-text-primary mb-6">
            Transforming Industries Across the Globe
          </h2>
          
          <p className="text-body-large text-text-secondary max-w-4xl mx-auto">
            From home workshops to industrial facilities, the Lightmake L4 adapts to any environment 
            while delivering consistent, professional-grade results that exceed expectations.
          </p>
        </div>

        {/* Applications Grid */}
        <div className="space-y-24">
          {applications.map((app, index) => (
            <div 
              key={index}
              className={`flex flex-col ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'
              } items-center gap-12 lg:gap-20`}
            >
              {/* Image */}
              <div className="flex-1">
                <div className="relative group">
                  <div className="absolute inset-0 bg-accent-primary/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                  <img 
                    src={app.image} 
                    alt={app.title}
                    className="relative w-full h-auto rounded-3xl border border-border-subtle group-hover:border-accent-primary/50 transition-all duration-500"
                  />
                  
                  {/* Overlay Content */}
                  <div className="absolute inset-0 bg-gradient-to-t from-near-black/80 via-transparent to-transparent rounded-3xl flex items-end p-8">
                    <div className="text-white">
                      <div className="text-accent-primary mb-2">{app.icon}</div>
                      <h3 className="text-xl font-bold mb-2">{app.title}</h3>
                      <p className="text-sm opacity-90">{app.subtitle}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 space-y-6">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 text-accent-primary">
                    {app.icon}
                    <span className="text-sm font-semibold uppercase tracking-wide">
                      {app.subtitle}
                    </span>
                  </div>
                  
                  <h3 className="text-subhead text-text-primary">
                    {app.title}
                  </h3>
                  
                  <p className="text-body text-text-secondary leading-relaxed">
                    {app.description}
                  </p>

                  {/* Use Case Highlight */}
                  <div className="card bg-gradient-to-r from-accent-primary/10 to-accent-hover/10 border-accent-primary/30">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-accent-primary animate-pulse"></div>
                      <span className="text-accent-primary font-semibold italic">
                        "{app.useCase}"
                      </span>
                    </div>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-3">
                  <h4 className="text-text-primary font-semibold">Key Capabilities:</h4>
                  {app.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent-primary"></div>
                      <span className="text-text-secondary">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button className="btn btn-primary flex items-center gap-2 mt-6">
                  Explore {app.title}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Success Stories Banner */}
        <div className="mt-32 card bg-gradient-to-r from-dark-surface to-hover-surface border-accent-primary/30">
          <div className="text-center space-y-6">
            <h3 className="text-subhead text-text-primary">
              Trusted by Industry Leaders Worldwide
            </h3>
            
            <div className="grid grid-2 md:grid-4 gap-8 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-primary mb-2">500+</div>
                <div className="text-text-secondary">Active Installations</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-primary mb-2">99.8%</div>
                <div className="text-text-secondary">Uptime Reliability</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-primary mb-2">50+</div>
                <div className="text-text-secondary">Countries Served</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-primary mb-2">24/7</div>
                <div className="text-text-secondary">Support Available</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute left-0 top-1/4 w-64 h-64 rounded-full bg-accent-primary/5 blur-3xl"></div>
    </section>
  )
}

export default ApplicationsShowcase