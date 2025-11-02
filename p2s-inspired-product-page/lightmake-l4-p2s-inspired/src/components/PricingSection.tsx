import React from 'react'
import { Check, Star } from 'lucide-react'

const PricingSection: React.FC = () => {
  const pricingTiers = [
    {
      name: "Prototyping Kit",
      price: "$7,995",
      priceNote: "Starting at",
      includes: [
        "L4 Printer",
        "1 Print Head Set",
        "Starter Materials Pack",
        "1-Year Warranty",
        "Email Support"
      ],
      bestFor: "Makers & Small Studios",
      cta: "Request Quote",
      recommended: false
    },
    {
      name: "Production Kit",
      price: "$11,495",
      priceNote: "Starting at",
      includes: [
        "Everything in Prototyping",
        "4 Print Head Sets",
        "Advanced Materials Pack",
        "3-Year Warranty",
        "Priority Support"
      ],
      bestFor: "Industrial & Manufacturing",
      cta: "Request Quote",
      recommended: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      priceNote: "Pricing",
      includes: [
        "Multi-unit discounts",
        "Custom configurations",
        "On-site training",
        "Dedicated account manager",
        "24/7 Premium Support"
      ],
      bestFor: "Large Operations",
      cta: "Contact Sales",
      recommended: false
    }
  ]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="pricing" className="section bg-near-black relative">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-headline text-text-primary mb-4">
            Pricing & Configuration
          </h2>
          <p className="text-body-large text-text-secondary max-w-3xl mx-auto">
            Choose the perfect configuration for your production needs
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`bg-bg-elevated rounded-lg p-8 relative transition-all duration-300 ${
                tier.recommended
                  ? 'border-4 border-accent-primary shadow-glow-trust scale-105'
                  : 'border border-border-subtle hover:border-border-moderate'
              }`}
            >
              {/* Recommended Badge */}
              {tier.recommended && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-accent-primary text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Star size={14} className="fill-white" />
                    Recommended
                  </div>
                </div>
              )}

              {/* Tier Name */}
              <h3 className="text-2xl font-bold text-text-primary mb-2">
                {tier.name}
              </h3>

              {/* Price */}
              <div className="mb-6">
                <div className="text-sm text-text-secondary mb-1">{tier.priceNote}</div>
                <div className="text-5xl font-bold text-text-primary">{tier.price}</div>
              </div>

              {/* Best For */}
              <div className="mb-6 pb-6 border-b border-border-subtle">
                <div className="text-sm text-text-secondary">Best for:</div>
                <div className="text-text-primary font-medium">{tier.bestFor}</div>
              </div>

              {/* Includes */}
              <div className="space-y-3 mb-8">
                {tier.includes.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <Check size={20} className="text-success-400 flex-shrink-0 mt-0.5" />
                    <span className="text-text-secondary text-sm">{item}</span>
                  </div>
                ))}
              </div>

              {/* Trust Signals Above CTA (NEW) */}
              <div className="mb-4 pb-4 border-b border-border-subtle">
                <div className="flex items-center gap-3 text-xs text-text-secondary mb-2">
                  <CheckCircle size={14} className="text-success-400" />
                  <span>60-Day Money-Back Guarantee</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-text-secondary">
                  <CheckCircle size={14} className="text-success-400" />
                  <span>0% APR Financing Available</span>
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={() => scrollToSection('contact')}
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                  tier.recommended
                    ? 'btn btn-primary'
                    : 'btn btn-secondary'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Additional Trust Elements */}
        <div className="flex flex-wrap justify-center items-center gap-6 text-center">
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <div className="w-2 h-2 rounded-full bg-success-400"></div>
            0% APR financing available
          </div>
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <div className="w-2 h-2 rounded-full bg-success-400"></div>
            60-day money-back guarantee
          </div>
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <div className="w-2 h-2 rounded-full bg-success-400"></div>
            Free shipping (Continental US)
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute left-1/3 bottom-1/4 w-96 h-96 rounded-full bg-accent-primary/5 blur-3xl"></div>
    </section>
  )
}

export default PricingSection
