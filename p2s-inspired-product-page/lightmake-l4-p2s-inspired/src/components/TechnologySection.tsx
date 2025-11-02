import React from 'react'
import { ArrowRight, Cpu, Gauge, Zap } from 'lucide-react'
import BeltVsLinearComparison from './BeltVsLinearComparison'

const TechnologySection: React.FC = () => {
  const technologies = [
    {
      id: 'grid-system',
      title: "4-Quadrant Grid System",
      subtitle: "Parallel Processing Revolution",
      description: "The 400×400mm build volume is intelligently divided into 4 equal 200×200mm quadrants, each with its own dedicated print head. This revolutionary approach eliminates the inefficiencies of traditional single-head systems that must move across the entire build area.",
      benefits: [
        "Zero inter-quadrant movement time",
        "True simultaneous 4-head operation",
        "5x faster total production speed",
        "Reduced material waste through optimized flow"
      ],
      image: "/grid_system_diagram.png",
      layout: "image-left"
    },
    {
      id: 'linear-motor',
      title: "Semiconductor-Grade Linear Motors",
      subtitle: "Precision Without Compromise",
      description: "Complete three-phase UVW electromagnetic system featuring alternating N/S permanent magnet arrays (N poles in blue, S poles in green) with synchronized UVW coil assembly. The 120° phase-shifted AC currents create a traveling magnetic field that propels the coil assembly along the magnet track with semiconductor-grade precision and zero mechanical wear.",
      benefits: [
        "0.02mm semiconductor-grade accuracy",
        "Three-phase traveling magnetic field",
        "Direct electromagnetic force transmission",
        "Zero mechanical wear or maintenance"
      ],
      video: "/linear_motor_principles_v4.mp4",
      layout: "image-right"
    },
    {
      id: 'precision-comparison',
      title: "Precision Revolution",
      subtitle: "10x Better Than Industry Standard",
      description: "While traditional FDM printers achieve 0.1-0.2mm accuracy, the Lightmake L4 delivers 0.02mm precision through advanced magnetic field control and real-time position feedback systems. This level of accuracy enables production-grade parts and intricate details previously impossible.",
      benefits: [
        "0.02mm vs 0.1mm industry standard",
        "Production-grade part quality",
        "Intricate detail reproduction",
        "Consistent accuracy across all heads"
      ],
      image: "/precision_comparison.png",
      layout: "image-left"
    },
    {
      id: 'belt-comparison',
      title: "Revolutionary Non-Contact Drive: Linear Motor vs Traditional Belt",
      subtitle: "Eliminating the Fundamental Wear Limitation",
      description: "Traditional FDM 3D printers employ stepper motors combined with contact-type belt drives, creating inherent wear points that degrade performance over time. Our Lightmake L4 utilizes advanced linear motors that achieve non-contact drive through magnetic field interaction, completely eliminating mechanical wear mechanisms and delivering the breakthrough of 'Contact-Free Operation' (zero-contact technology). This revolutionary approach fundamentally solves the belt wear issue that has been the critical lifespan bottleneck plaguing traditional FDM products.",
      benefits: [
        "Complete elimination of contact-based wear mechanisms",
        "Non-contact magnetic field drive technology",
        "Zero maintenance requirements throughout product lifetime",
        "Fundamental solution to traditional FDM lifespan limitations"
      ],
      component: 'comparison', // Special flag for custom component
      layout: "full-width"
    },
    {
      id: 'motor-principles',
      title: "Three-Phase Linear Motor Operation",
      subtitle: "The Science Behind the Motion",
      description: "Understanding how our semiconductor-grade linear motors convert electrical energy into precise linear motion through electromagnetic field interaction. The three-phase U/V/W windings create a traveling magnetic field that interacts with the permanent magnet array to produce continuous, frictionless movement.",
      benefits: [
        "Traveling magnetic field from 3-phase AC power",
        "Real-time electromagnetic field coordination",
        "Instant response to control signals",
        "Continuous force generation without interruption"
      ],
      image: "/linear_motor_animation_threephase_trimmed2.gif",
      layout: "image-left"
    }
  ]

  return (
    <section id="technology" className="section-large bg-gradient-to-b from-near-black to-dark-surface">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-subtle border border-accent-primary/20 mb-6">
            <Cpu className="text-accent-primary" size={20} />
            <span className="text-accent-primary font-semibold">Technology Deep Dive</span>
          </div>
          
          <h2 className="text-headline text-text-primary mb-6">
            Engineering Excellence in Every Component
          </h2>
          
          <p className="text-body-large text-text-secondary max-w-4xl mx-auto">
            Discover the revolutionary technologies that make the Lightmake L4 the most advanced 
            3D printing solution for professionals, creators, and manufacturers.
          </p>
        </div>

        {/* Technology Sections */}
        <div className="space-y-32">
          {technologies.map((tech, index) => (
            <div 
              key={tech.id}
              id={tech.id}
              className={`flex flex-col ${
                tech.layout === 'image-right' ? 'lg:flex-row-reverse' : 
                tech.layout === 'full-width' ? 'lg:flex-row' : 'lg:flex-row'
              } items-center gap-12 lg:gap-20`}
            >
              {/* Custom Component - Belt vs Linear Comparison */}
              {tech.component === 'comparison' ? (
                <div className="w-full">
                  <BeltVsLinearComparison />
                </div>
              ) : (
                <>
                  {/* Content */}
                  <div className="flex-1 space-y-6">
                    <div className="space-y-4">
                      <div className="inline-flex items-center gap-2 text-accent-primary">
                        <Gauge size={20} />
                        <span className="text-sm font-semibold uppercase tracking-wide">
                          {tech.subtitle}
                        </span>
                      </div>
                      
                      <h3 className="text-subhead text-text-primary">
                        {tech.title}
                      </h3>
                      
                      <p className="text-body text-text-secondary leading-relaxed">
                        {tech.description}
                      </p>
                    </div>

                    {/* Benefits List */}
                    <div className="space-y-3">
                      {tech.benefits.map((benefit, benefitIndex) => (
                        <div key={benefitIndex} className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-accent-primary"></div>
                          <span className="text-text-secondary">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    {/* Enhanced Technical Explanation for Motor Principles */}
                    {tech.id === 'motor-principles' && (
                      <div className="mt-8 p-6 rounded-xl bg-dark-surface/50 border border-border-subtle">
                        <h4 className="text-lg font-semibold text-text-primary mb-4">How the Traveling Magnetic Field Works</h4>
                        <div className="space-y-4 text-sm text-text-secondary">
                          <div>
                            <span className="font-medium text-accent-primary">Phase U (Blue):</span> Creates the fundamental magnetic field that establishes the base electromagnetic pattern
                          </div>
                          <div>
                            <span className="font-medium text-red-400">Phase V (Red):</span> Shifts 120° to create a secondary field that reinforces movement in one direction while canceling opposing forces
                          </div>
                          <div>
                            <span className="font-medium text-green-400">Phase W (Green):</span> Completes the three-phase system with another 120° phase shift, creating a continuous rotating magnetic field
                          </div>
                          <div className="mt-4 p-3 rounded-lg bg-accent-primary/10 border border-accent-primary/20">
                            <span className="font-medium text-accent-primary">Result:</span> The superposition of these three phase-shifted magnetic fields creates a traveling wave that propels the electromagnetic assembly along the permanent magnet track at speeds up to 1000mm/s with nanometer precision.
                          </div>
                        </div>
                      </div>
                    )}

                    {/* CTA Button */}
                    <button className="btn btn-ghost flex items-center gap-2 mt-6">
                      Learn More
                      <ArrowRight size={16} className="text-accent-primary" />
                    </button>
                  </div>

                  {/* Image/Video */}
                  <div className="flex-1">
                    <div className="relative group">
                      <div className="absolute inset-0 bg-accent-primary/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                      
                      {tech.video ? (
                        <video 
                          src={tech.video} 
                          controls
                          loop
                          muted
                          autoPlay
                          className="relative w-full h-auto rounded-2xl border border-border-subtle group-hover:border-accent-primary/50 transition-all duration-300"
                        >
                          Your browser does not support the video tag.
                        </video>
                      ) : (
                        <img 
                          src={tech.image} 
                          alt={tech.title}
                          className="relative w-full h-auto rounded-2xl border border-border-subtle group-hover:border-accent-primary/50 transition-all duration-300"
                        />
                      )}
                      
                      {/* Glow Effect */}
                      <div className="absolute -inset-1 bg-gradient-to-r from-accent-primary/30 to-accent-hover/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm"></div>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-32 grid grid-2 lg:grid-4 gap-8">
          <div className="text-center card">
            <Zap className="text-accent-primary mx-auto mb-4" size={48} />
            <div className="text-2xl font-bold text-text-primary mb-2">1000mm/s</div>
            <div className="text-text-secondary">Max Speed Per Head</div>
          </div>
          
          <div className="text-center card">
            <Gauge className="text-accent-primary mx-auto mb-4" size={48} />
            <div className="text-2xl font-bold text-text-primary mb-2">20,000mm/s²</div>
            <div className="text-text-secondary">Max Acceleration</div>
          </div>
          
          <div className="text-center card">
            <Cpu className="text-accent-primary mx-auto mb-4" size={48} />
            <div className="text-2xl font-bold text-text-primary mb-2">40mm³/s</div>
            <div className="text-text-secondary">Max Flow Rate</div>
          </div>
          
          <div className="text-center card">
            <Zap className="text-accent-primary mx-auto mb-4" size={48} />
            <div className="text-2xl font-bold text-text-primary mb-2">400×400×400mm</div>
            <div className="text-text-secondary">Total Build Volume</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TechnologySection