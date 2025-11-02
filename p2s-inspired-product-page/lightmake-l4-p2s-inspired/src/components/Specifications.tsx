import React, { useState } from 'react'
import { ChevronDown, ChevronRight, Monitor, Gauge, Zap, Package } from 'lucide-react'

const Specifications: React.FC = () => {
  const [activeTab, setActiveTab] = useState('performance')

  const tabs = [
    { id: 'performance', label: 'Performance', icon: <Gauge size={20} /> },
    { id: 'build', label: 'Build Volume', icon: <Package size={20} /> },
    { id: 'electronics', label: 'Electronics', icon: <Monitor size={20} /> },
    { id: 'materials', label: 'Materials', icon: <Zap size={20} /> }
  ]

  const specifications = {
    performance: [
      {
        category: "Printing Speed",
        specs: [
          { label: "Max Speed Per Head", value: "1000 mm/s" },
          { label: "Max Acceleration", value: "20,000 mm/s²" },
          { label: "Max Flow Rate", value: "40 mm³/s" },
          { label: "Simultaneous Operation", value: "4 heads" }
        ]
      },
      {
        category: "Precision & Accuracy",
        specs: [
          { label: "Positioning Accuracy", value: "±0.02 mm" },
          { label: "Layer Height Range", value: "0.02 - 0.3 mm" },
          { label: "Minimum Feature Size", value: "0.1 mm" },
          { label: "Repeatability", value: "±0.01 mm" }
        ]
      }
    ],
    build: [
      {
        category: "Build Volume",
        specs: [
          { label: "Total Build Volume", value: "400 × 400 × 400 mm" },
          { label: "Per Head Quadrant", value: "200 × 200 × 400 mm" },
          { label: "Build Plate", value: "Aluminum, heated" },
          { label: "Heated Chamber", value: "Up to 60°C" }
        ]
      },
      {
        category: "Build Quality",
        specs: [
          { label: "Surface Finish", value: "0.1 mm Ra" },
          { label: "Dimensional Accuracy", value: "±0.1%" },
          { label: "Support Structures", value: "Dissolvable & Breakaway" },
          { label: "Overhang Capability", value: "45° without support" }
        ]
      }
    ],
    electronics: [
      {
        category: "Control System",
        specs: [
          { label: "Main Controller", value: "ARM Cortex-M7 480MHz" },
          { label: "Stepper Drivers", value: "Closed-loop servo" },
          { label: "Linear Motors", value: "4-channel UVW" },
          { label: "Position Feedback", value: "Magnetic encoders" }
        ]
      },
      {
        category: "Connectivity",
        specs: [
          { label: "Network", value: "WiFi 6, Ethernet" },
          { label: "USB", value: "USB 3.0" },
          { label: "Cloud Integration", value: "Real-time monitoring" },
          { label: "API", value: "RESTful & WebSocket" }
        ]
      }
    ],
    materials: [
      {
        category: "Supported Materials",
        specs: [
          { label: "Standard PLA", value: "Yes" },
          { label: "PETG", value: "Yes" },
          { label: "ABS/ASA", value: "Yes" },
          { label: "TPU (Flexible)", value: "Yes" }
        ]
      },
      {
        category: "Advanced Materials",
        specs: [
          { label: "Carbon Fiber", value: "Yes" },
          { label: "Nylon", value: "Yes" },
          { label: "PC (Polycarbonate)", value: "Yes" },
          { label: "PEEK/PEKK", value: "Yes" }
        ]
      }
    ]
  }

  const keyMetrics = [
    {
      title: "Build Volume",
      value: "400×400×400mm",
      subtitle: "Largest in class",
      color: "text-accent-primary"
    },
    {
      title: "Max Speed",
      value: "1000mm/s",
      subtitle: "Per head simultaneous",
      color: "text-success"
    },
    {
      title: "Accuracy",
      value: "±0.02mm",
      subtitle: "Semiconductor-grade",
      color: "text-warning"
    },
    {
      title: "Throughput",
      value: "5x Faster",
      subtitle: "vs traditional systems",
      color: "text-accent-primary"
    }
  ]

  return (
    <section id="specifications" className="section-large bg-gradient-to-b from-pure-black to-dark-surface">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-subtle border border-accent-primary/20 mb-6">
            <Monitor className="text-accent-primary" size={20} />
            <span className="text-accent-primary font-semibold">Technical Specifications</span>
          </div>
          
          <h2 className="text-headline text-text-primary mb-6">
            Engineering Excellence at Every Detail
          </h2>
          
          <p className="text-body-large text-text-secondary max-w-4xl mx-auto">
            Comprehensive technical specifications showcasing the precision engineering, 
            performance capabilities, and advanced features that make the Lightmake L4 
            the ultimate choice for professional 3D printing.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-2 lg:grid-4 gap-6 mb-20">
          {keyMetrics.map((metric, index) => (
            <div key={index} className="card text-center">
              <div className={`text-3xl font-bold ${metric.color} mb-2`}>
                {metric.value}
              </div>
              <div className="text-text-primary font-semibold mb-1">
                {metric.title}
              </div>
              <div className="text-text-secondary text-sm">
                {metric.subtitle}
              </div>
            </div>
          ))}
        </div>

        {/* Tabbed Interface */}
        <div className="card">
          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 mb-8 p-2 bg-hover-surface rounded-xl">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-accent-primary text-white'
                    : 'text-text-secondary hover:text-text-primary hover:bg-hover-surface'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="space-y-8">
            {specifications[activeTab as keyof typeof specifications].map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h3 className="text-subhead text-text-primary mb-6 flex items-center gap-2">
                  <div className="w-1 h-6 bg-accent-primary rounded-full"></div>
                  {category.category}
                </h3>
                
                <div className="space-y-4">
                  {category.specs.map((spec, specIndex) => (
                    <div 
                      key={specIndex}
                      className="flex items-center justify-between py-3 border-b border-border-subtle last:border-b-0"
                    >
                      <span className="text-text-secondary">{spec.label}</span>
                      <span className="text-text-primary font-mono font-medium">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance & Certifications */}
        <div className="mt-20 grid grid-1 md:grid-2 gap-8">
          <div className="card">
            <h3 className="text-subhead text-text-primary mb-4 flex items-center gap-2">
              <Package className="text-accent-primary" size={24} />
              Compliance & Certifications
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-success"></div>
                <span className="text-text-secondary">CE Marking (Europe)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-success"></div>
                <span className="text-text-secondary">FCC Compliance (USA)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-success"></div>
                <span className="text-text-secondary">RoHS Directive</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-success"></div>
                <span className="text-text-secondary">ISO 9001 Quality Management</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-subhead text-text-primary mb-4 flex items-center gap-2">
              <Monitor className="text-accent-primary" size={24} />
              Environmental & Power
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent-primary"></div>
                <span className="text-text-secondary">Power Consumption: 2000W max</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent-primary"></div>
                <span className="text-text-secondary">Operating Temperature: 15-35°C</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent-primary"></div>
                <span className="text-text-secondary">Humidity: 20-80% RH non-condensing</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent-primary"></div>
                <span className="text-text-secondary">Noise Level: &lt;45dB during operation</span>
              </div>
            </div>
          </div>
        </div>

        {/* Download CTA */}
        <div className="mt-20 text-center">
          <div className="card bg-gradient-to-r from-accent-primary/10 to-accent-hover/10 border-accent-primary/30">
            <h3 className="text-subhead text-text-primary mb-4">
              Need Complete Technical Documentation?
            </h3>
            <p className="text-text-secondary mb-6">
              Download the comprehensive technical specification sheet for detailed engineering data, 
              dimensional drawings, and installation requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn btn-primary">
                Download Spec Sheet (PDF)
              </button>
              <button className="btn btn-secondary">
                Request Dimensional Drawings
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Specifications