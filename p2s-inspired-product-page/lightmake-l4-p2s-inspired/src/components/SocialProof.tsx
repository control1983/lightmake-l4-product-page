import React from 'react'
import { Star, ArrowRight } from 'lucide-react'

const SocialProof: React.FC = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Manufacturing Engineer",
      company: "TechCorp",
      quote: "The 4-quadrant system reduced our prototyping cycle from 2 weeks to 3 days. ROI achieved in 4 months.",
      proofMetric: "4-month ROI",
      rating: 5
    },
    {
      name: "Marcus Rodriguez",
      role: "Founder",
      company: "MakerSpace Labs",
      quote: "Linear motor precision is game-changing. We've eliminated post-processing on 80% of our production runs.",
      proofMetric: "80% reduction",
      rating: 5
    },
    {
      name: "Dr. Aisha Patel",
      role: "Research Lead",
      company: "UniversityTech",
      quote: "Running 24/7 for 8 months with zero maintenance. The reliability claim is real.",
      proofMetric: "8 months uptime",
      rating: 5
    }
  ]

  const trustBadges = [
    "Featured in TechCrunch",
    "3D Printing Industry",
    "Make Magazine"
  ]

  const renderStars = (rating: number) => {
    return Array.from({ length: rating }).map((_, i) => (
      <Star key={i} size={16} className="fill-trust-social-gold text-trust-social-gold" />
    ))
  }

  return (
    <section id="social-proof" className="section bg-pure-black relative">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-headline text-text-primary mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-body-large text-text-secondary max-w-3xl mx-auto">
            Join hundreds of companies transforming their production with the L4
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-bg-elevated border border-border-subtle rounded-lg p-8 hover:shadow-glow-social transition-all duration-300"
            >
              {/* Rating Stars */}
              <div className="flex gap-1 mb-4">
                {renderStars(testimonial.rating)}
              </div>

              {/* Quote */}
              <blockquote className="text-lg text-text-primary mb-6 italic">
                "{testimonial.quote}"
              </blockquote>

              {/* Customer Info */}
              <div className="flex items-center gap-4">
                {/* Avatar Placeholder */}
                <div className="w-12 h-12 rounded-full bg-accent-primary/20 border-2 border-trust-blue flex items-center justify-center">
                  <span className="text-trust-blue font-semibold">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                
                {/* Details */}
                <div>
                  <div className="text-text-primary font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-text-secondary">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>

              {/* Proof Metric */}
              <div className="mt-6 pt-6 border-t border-border-subtle">
                <div className="text-metric text-accent-primary">
                  {testimonial.proofMetric}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge Row */}
        <div className="text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-6 mb-8">
            {trustBadges.map((badge, index) => (
              <div
                key={index}
                className="px-4 py-2 rounded-full border border-border-trust bg-accent-subtle text-trust-blue text-sm font-medium"
              >
                {badge}
              </div>
            ))}
          </div>

          {/* CTA */}
          <button className="btn btn-ghost inline-flex items-center gap-2">
            Read Full Case Studies
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute right-1/4 top-1/3 w-96 h-96 rounded-full bg-trust-social-gold/5 blur-3xl"></div>
    </section>
  )
}

export default SocialProof
