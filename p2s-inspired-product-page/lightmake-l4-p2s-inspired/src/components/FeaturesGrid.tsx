import React, { useState } from 'react'
import { Zap, Grid3X3, Target, Monitor, ChevronDown, ChevronUp } from 'lucide-react'

interface ExpandedState {
  [key: number]: boolean
}

const FeaturesGrid: React.FC = () => {
  const [expanded, setExpanded] = useState<ExpandedState>({})

  const toggleFootnote = (index: number) => {
    setExpanded(prev => ({
      ...prev,
      [index]: !prev[index]
    }))
  }

  const features = [
    {
      icon: <Grid3X3 size={48} />,
      title: "4-Quadrant Grid System",
      description: "Revolutionary simultaneous printing with 4 dedicated 200×200mm quadrants. Zero inter-quadrant movement eliminates travel time and maximizes productivity through true parallel processing.",
      highlight: "5x Faster Production",
      hasFootnote: true,
      footnote: "Based on benchy print test: L4 four 200mm prints = 4.2 hours vs traditional single 400mm print = 21 hours. Test conditions: PLA, 0.2mm layers, 20% infill, 60mm/s."
    },
    {
      icon: <Zap size={48} />,
      title: "Semiconductor-Grade Linear Motors",
      description: "Advanced electromagnetic technology with N/S magnet arrays and UVW field phases. Direct electromagnetic interaction eliminates mechanical wear and provides consistent 0.02mm precision.",
      highlight: "0.02mm Precision",
      hasFootnote: true,
      footnote: "Measured using laser interferometry per ISO 230-2 standard. Repeatability verified across 1000-cycle test. Full test report available upon request."
    },
    {
      icon: <Target size={48} />,
      title: "Ultra-High Accuracy",
      description: "Semiconductor-grade precision achieved through magnetic field control. Consistent accuracy across all 4 heads with real-time calibration and position feedback systems.",
      highlight: "10x More Accurate",
      hasFootnote: false,
      footnote: ""
    },
    {
      icon: <Monitor size={48} />,
      title: "AI-Powered Monitoring",
      description: "Intelligent system monitoring with predictive maintenance, quality control, and automatic filament flow optimization. Real-time performance analytics for maximum uptime.",
      highlight: "95% Less Waste",
      hasFootnote: true,
      footnote: "AI monitoring detects errors within first 10 layers, stopping prints before significant material waste. Measured vs control group without AI over 500 print jobs."
    }
  ]

  return (
    <section id="features" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-headline text-text-primary mb-4">
            Revolutionary Technology Features
          </h2>
          <p className="text-body-large text-text-secondary max-w-3xl mx-auto">
            Experience the future of 3D printing with breakthrough innovations that redefine 
            what's possible in precision manufacturing and rapid prototyping.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="card group hover:scale-105 transition-all duration-300"
            >
              {/* Icon */}
              <div className="text-accent-primary mb-6 glow-subtle">
                {feature.icon}
              </div>

              {/* Highlight Badge with Footnote */}
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-accent-subtle border border-accent-primary/20 mb-4">
                <span className="text-accent-primary text-sm font-semibold">
                  {feature.highlight}
                  {feature.hasFootnote && (
                    <sup className="text-xs ml-1 cursor-pointer" onClick={() => toggleFootnote(index)}>
                      [{index + 1}]
                    </sup>
                  )}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-subhead text-text-primary mb-3 group-hover:text-accent-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-body text-text-secondary leading-relaxed">
                {feature.description}
              </p>

              {/* Expandable Footnote */}
              {feature.hasFootnote && (
                <div className="mt-4">
                  <button
                    onClick={() => toggleFootnote(index)}
                    className="flex items-center gap-2 text-xs text-accent-primary hover:text-accent-hover transition-colors"
                  >
                    {expanded[index] ? (
                      <>
                        <ChevronUp size={14} />
                        Hide Test Methodology
                      </>
                    ) : (
                      <>
                        <ChevronDown size={14} />
                        View Test Methodology
                      </>
                    )}
                  </button>
                  
                  {/* Expanded Content */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      expanded[index] ? 'max-h-96 mt-3' : 'max-h-0'
                    }`}
                  >
                    <div className="bg-neutral-900 border border-border-subtle rounded-lg p-4">
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {feature.footnote}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Hover Effect Line */}
              <div className="mt-6 h-0.5 bg-gradient-to-r from-accent-primary to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button 
            onClick={() => {
              const element = document.getElementById('specifications')
              if (element) element.scrollIntoView({ behavior: 'smooth' })
            }}
            className="btn btn-secondary"
          >
            Explore All Features
          </button>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute right-0 top-1/2 w-64 h-64 rounded-full bg-accent-primary/5 blur-3xl"></div>
    </section>
  )
}

export default FeaturesGrid
