import React, { useState, useEffect } from 'react'
import { Activity, Gauge, Zap, Shield, Clock, ArrowRight } from 'lucide-react'

const BeltVsLinearComparison: React.FC = () => {
  const [activeComparison, setActiveComparison] = useState<'belt' | 'linear'>('belt')
  const [animationPhase, setAnimationPhase] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationPhase(prev => (prev + 1) % 4)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const beltSystem = {
    title: "Traditional FDM Belt Drive",
    subtitle: "Contact-Type Belt Transmission",
    color: "from-red-500/20 to-orange-500/20",
    borderColor: "border-red-500/30",
    textColor: "text-red-400",
    iconColor: "text-red-500",
    issues: [
      { icon: Activity, label: "Contact Wear Mechanism", impact: "Inherent", description: "Stepper motor + belt contact creates inevitable wear points" },
      { icon: Clock, label: "FDM Lifespan Bottleneck", impact: "Critical", description: "Belt degradation limits overall product lifetime" },
      { icon: Gauge, label: "Accuracy Degradation", impact: "Progressive", description: "Positioning precision worsens with belt wear" },
      { icon: Zap, label: "Speed & Vibration Limits", impact: "200mm/s", description: "Belt slip risk limits performance potential" }
    ],
    animation: (
      <div className="relative w-full h-64 bg-gradient-to-r from-red-900/20 to-orange-900/20 rounded-xl border border-red-500/30 overflow-hidden">
        {/* Belt Visualization */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3/4 h-8 bg-gradient-to-r from-red-600 to-orange-600 rounded-full relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-orange-400 animate-pulse"></div>
            {/* Belt Teeth Animation */}
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-6 bg-red-800"
                style={{
                  left: `${i * 6.6}%`,
                  top: '-8px',
                  animationDelay: `${i * 0.1}s`
                }}
              ></div>
            ))}
          </div>
        </div>
        
        {/* Pulley System */}
        <div className="absolute left-8 top-1/2 transform -translate-y-1/2">
          <div className="w-12 h-12 border-4 border-red-500 rounded-full bg-red-900/50 animate-spin" style={{ animationDuration: '3s' }}>
            <div className="w-4 h-4 bg-red-400 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
          </div>
        </div>
        
        {/* Movement Issues Visualization */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="w-3 h-16 bg-red-600 rounded-t belt-animation"
            ></div>
          ))}
        </div>
        
        {/* Issue Indicators */}
        <div className="absolute top-4 right-4 space-y-2">
          <div className="flex items-center gap-2 text-red-400 text-xs">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
            <span>Wear Detected</span>
          </div>
          <div className="flex items-center gap-2 text-orange-400 text-xs">
            <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
            <span>Vibration</span>
          </div>
        </div>
      </div>
    )
  }

  const linearSystem = {
    title: "Linear Motor Drive",
    subtitle: "Non-Contact Magnetic Field Technology",
    color: "from-blue-500/20 to-cyan-500/20",
    borderColor: "border-blue-500/30",
    textColor: "text-blue-400",
    iconColor: "text-blue-500",
    advantages: [
      { icon: Shield, label: "Contact-Free Operation", impact: "Complete", description: "No mechanical contact - magnetic field drive eliminates all wear" },
      { icon: Gauge, label: "Semiconductor Precision", impact: "0.02mm", description: "Consistent accuracy throughout product lifetime" },
      { icon: Zap, label: "Instant Response", impact: "1000mm/s", description: "Direct electromagnetic force transmission" },
      { icon: Clock, label: "Zero Maintenance", impact: "Lifetime", description: "Fundamental solution to FDM lifespan limitations" }
    ],
    animation: (
      <div className="relative w-full h-64 bg-gradient-to-r from-blue-900/20 to-cyan-900/20 rounded-xl border border-blue-500/30 overflow-hidden">
        {/* Magnetic Track */}
        <div className="absolute bottom-8 left-4 right-4 h-8 bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-700 rounded-full relative overflow-hidden">
          {/* Magnetic Field Lines */}
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-full h-1 bg-gradient-to-r from-cyan-400/50 to-blue-400/50 rounded-full magnetic-field"
              style={{ top: `${i * 8}px` }}
            ></div>
          ))}
        </div>
        
        {/* Coil Assembly */}
        <div
          className="absolute w-16 h-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg shadow-lg shadow-blue-500/50 transition-all duration-1000 ease-out"
          style={{
            left: `${animationPhase * 20}%`,
            bottom: '5px'
          }}
        >
          {/* Phase Indicators */}
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 flex gap-1">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
            <div className="w-2 h-2 bg-blue-300 rounded-full animate-pulse" style={{ animationDelay: '0.6s' }}></div>
          </div>
          
          {/* Electromagnetic Field */}
          <div className="absolute -inset-2 bg-blue-400/20 rounded-xl animate-pulse"></div>
        </div>
        
        {/* Performance Metrics */}
        <div className="absolute top-4 left-4 space-y-2">
          <div className="flex items-center gap-2 text-blue-400 text-xs">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Optimal Performance</span>
          </div>
          <div className="flex items-center gap-2 text-cyan-400 text-xs">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
            <span>Electromagnetic Drive</span>
          </div>
        </div>
        
        {/* Precision Visualization */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <div className="text-xs text-blue-300 bg-blue-900/50 px-3 py-1 rounded-full border border-blue-500/30">
            ±0.02mm Precision
          </div>
        </div>
      </div>
    )
  }

  const currentSystem = activeComparison === 'belt' ? beltSystem : linearSystem

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-subtle border border-accent-primary/20 mb-4">
          <Activity className="text-accent-primary" size={20} />
          <span className="text-accent-primary font-semibold">Drive Technology Comparison</span>
        </div>
        
        <h3 className="text-subhead text-text-primary mb-4">
          Revolutionary Non-Contact Drive: Linear Motor vs Traditional Belt
        </h3>
        
        <p className="text-body text-text-secondary max-w-3xl mx-auto">
          Traditional FDM 3D printers rely on stepper motors with contact-type belt drives, creating inherent wear limitations. Our breakthrough linear motor technology achieves non-contact drive through magnetic fields, delivering 'Contact-Free Operation' (zero-contact technology) and fundamentally solving the lifespan bottleneck of traditional FDM products.
        </p>
      </div>

      {/* Interactive Toggle */}
      <div className="flex justify-center">
        <div className="bg-dark-surface rounded-xl p-2 border border-border-subtle">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveComparison('belt')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeComparison === 'belt'
                  ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Traditional FDM Belt Drive
            </button>
            <button
              onClick={() => setActiveComparison('linear')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeComparison === 'linear'
                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Linear Motor Drive
            </button>
          </div>
        </div>
      </div>

      {/* Main Comparison Display */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Animation Visualization */}
        <div className="space-y-6">
          <div className={`${currentSystem.color} ${currentSystem.borderColor} rounded-2xl p-6 border`}>
            <div className="flex items-center gap-3 mb-4">
              <Activity className={currentSystem.iconColor} size={24} />
              <div>
                <h4 className={`text-xl font-semibold ${currentSystem.textColor}`}>
                  {currentSystem.title}
                </h4>
                <p className={`text-sm ${currentSystem.textColor}/70`}>
                  {currentSystem.subtitle}
                </p>
              </div>
            </div>
            
            {currentSystem.animation}
          </div>
        </div>

        {/* Performance Details */}
        <div className="space-y-6">
          <h4 className="text-lg font-semibold text-text-primary">
            {activeComparison === 'belt' ? 'Performance Issues' : 'System Advantages'}
          </h4>
          
          <div className="space-y-4">
            {(activeComparison === 'belt' ? beltSystem.issues : linearSystem.advantages).map((item, index) => (
              <div 
                key={index}
                className={`p-4 rounded-xl border transition-all duration-300 hover:scale-105 ${
                  activeComparison === 'belt'
                    ? 'bg-red-900/10 border-red-500/20 hover:border-red-500/40'
                    : 'bg-blue-900/10 border-blue-500/20 hover:border-blue-500/40'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    activeComparison === 'belt' ? 'bg-red-500/20' : 'bg-blue-500/20'
                  }`}>
                    <item.icon 
                      size={20} 
                      className={activeComparison === 'belt' ? 'text-red-400' : 'text-blue-400'} 
                    />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h5 className="font-semibold text-text-primary">{item.label}</h5>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        activeComparison === 'belt'
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-green-500/20 text-green-400'
                      }`}>
                        {item.impact}
                      </span>
                    </div>
                    <p className="text-sm text-text-secondary">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Key Comparison Metrics */}
      <div className="bg-dark-surface rounded-2xl p-8 border border-border-subtle">
        <h4 className="text-lg font-semibold text-text-primary text-center mb-6">
          Technical Comparison Summary
        </h4>
        
        <div className="grid grid-2 lg:grid-4 gap-6">
          <div className="text-center space-y-2">
            <div className="text-2xl font-bold text-red-400">0.1mm+</div>
            <div className="text-sm text-text-secondary">Belt Accuracy</div>
            <div className="text-xs text-red-400">Degrades Over Time</div>
          </div>
          
          <div className="text-center space-y-2">
            <div className="text-2xl font-bold text-blue-400">0.02mm</div>
            <div className="text-sm text-text-secondary">Linear Motor Accuracy</div>
            <div className="text-xs text-green-400">Lifetime Consistent</div>
          </div>
          
          <div className="text-center space-y-2">
            <div className="text-2xl font-bold text-red-400">200mm/s</div>
            <div className="text-sm text-text-secondary">Belt Speed Limit</div>
            <div className="text-xs text-red-400">Belt Slip Risk</div>
          </div>
          
          <div className="text-center space-y-2">
            <div className="text-2xl font-bold text-blue-400">1000mm/s</div>
            <div className="text-sm text-text-secondary">Linear Motor Speed</div>
            <div className="text-xs text-green-400">Instant Response</div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="text-center">
        <button className="btn btn-primary flex items-center gap-2 mx-auto">
          Discover Non-Contact Drive Revolution
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}

export default BeltVsLinearComparison