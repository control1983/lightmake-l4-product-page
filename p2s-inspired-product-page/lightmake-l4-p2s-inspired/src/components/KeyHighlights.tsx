import React from 'react'
import { Zap, Target, Shield, Headphones } from 'lucide-react'

const KeyHighlights: React.FC = () => {
  const highlights = [
    {
      icon: <Zap size={28} />,
      metric: "5x Faster",
      benefit: "Complete 5 prints simultaneously vs traditional single-head systems"
    },
    {
      icon: <Target size={28} />,
      metric: "±0.02mm",
      benefit: "Semiconductor-grade accuracy for production-quality parts"
    },
    {
      icon: <Shield size={28} />,
      metric: "99.8% Uptime",
      benefit: "AI-powered monitoring prevents failures before they happen"
    },
    {
      icon: <Headphones size={28} />,
      metric: "24/7",
      benefit: "Expert support with <2 hour response time guarantee"
    }
  ]

  return (
    <section id="highlights" className="section bg-near-black relative">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="bg-bg-elevated border border-border-subtle rounded-lg p-8 hover:shadow-glow-trust hover:scale-105 transition-all duration-300"
            >
              {/* Icon */}
              <div className="text-trust-blue mb-4">
                {highlight.icon}
              </div>

              {/* Metric */}
              <div className="text-metric text-text-primary mb-2">
                {highlight.metric}
              </div>

              {/* Benefit Statement */}
              <p className="text-sm text-text-secondary leading-relaxed">
                {highlight.benefit}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Background Glow */}
      <div className="absolute left-1/4 top-1/2 w-64 h-64 rounded-full bg-accent-primary/5 blur-3xl"></div>
    </section>
  )
}

export default KeyHighlights
