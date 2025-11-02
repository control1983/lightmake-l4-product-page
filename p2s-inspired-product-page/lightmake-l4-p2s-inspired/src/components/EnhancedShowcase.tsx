import React, { useState, useEffect } from 'react';
import { Rocket, Heart, Car, FlaskConical, Package, TestTube, ArrowRight, CheckCircle } from 'lucide-react';

interface CaseMetrics {
  accuracy?: string;
  time_reduction?: string;
  annual_savings?: string;
  compliance?: string;
  material?: string;
  precision?: string;
  strength?: string;
  temperature?: string;
  lifespan?: string;
  materials?: string;
  applications?: string;
  throughput?: string;
  consistency?: string;
  cost_reduction?: string;
  iteration_speed?: string;
  complexity?: string;
  standards?: string;
}

interface CaseStudy {
  industry: string;
  application: string;
  client?: string;
  key_benefit?: string;
  metrics: CaseMetrics;
  description: string;
  image: string;
  details?: string;
}

interface ApplicationsData {
  featured: CaseStudy;
  grid_cases: CaseStudy[];
}

const industryIcons = {
  'Aerospace Manufacturing': Rocket,
  'Medical Device': Heart,
  'Automotive': Car,
  'Research Institution': FlaskConical,
  'Production Manufacturing': Package,
  'Materials Testing': TestTube,
  'Custom Engineering': Package,
};

const industryColorValues = {
  'Aerospace Manufacturing': '#8b5cf6',
  'Medical Device': '#ec4899',
  'Automotive': '#f97316',
  'Research Institution': '#60a5fa',
  'Production Manufacturing': '#10b981',
  'Materials Testing': '#6366f1',
  'Custom Engineering': '#f59e0b',
};

const EnhancedShowcase: React.FC = () => {
  const [applicationsData, setApplicationsData] = useState<ApplicationsData | null>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/data/applications.json')
      .then(response => response.json())
      .then(data => {
        setApplicationsData(data);
        setIsLoading(false);
      })
      .catch(error => {
        console.error('Error loading applications data:', error);
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return (
      <section className="py-24 bg-pure-black">
        <div className="container mx-auto px-6">
          <div className="animate-pulse">
            <div className="h-12 bg-dark-surface rounded w-1/3 mb-4"></div>
            <div className="h-6 bg-dark-surface rounded w-2/3 mb-12"></div>
            <div className="h-96 bg-dark-surface rounded mb-8"></div>
          </div>
        </div>
      </section>
    );
  }

  if (!applicationsData) {
    return null;
  }

  const { featured, grid_cases } = applicationsData;
  const FeaturedIcon = industryIcons[featured.industry as keyof typeof industryIcons] || Package;
  const featuredColorValue = industryColorValues[featured.industry as keyof typeof industryColorValues] || '#60a5fa';

  return (
    <section className="py-24 bg-pure-black relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-near-black via-pure-black to-near-black opacity-50"></div>
      
      <div className="container mx-auto px-6 max-w-[1300px] relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-4 px-4 py-2 bg-bg-elevated rounded-full border border-border-subtle">
            <CheckCircle className="w-4 h-4 text-phase2-advantage" />
            <span className="text-sm font-medium text-phase2-advantage uppercase tracking-wider">
              Professional Applications
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-text-primary to-text-secondary bg-clip-text text-transparent">
            Enterprise-Grade Results
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Real-world applications demonstrating L4's superiority in precision manufacturing, 
            multi-material capabilities, and production scalability
          </p>
        </div>

        {/* Featured Case Hero */}
        <div 
          className="relative mb-12 rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-showcase-featured"
          style={{ height: '600px' }}
        >
          {/* Background with gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-dark-surface to-near-black"></div>
          
          {/* Content */}
          <div className="relative h-full flex flex-col md:flex-row items-stretch p-8 md:p-12">
            {/* Left Content */}
            <div className="flex-1 flex flex-col justify-center z-10">
              {/* Industry Badge */}
              <div 
                className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-bg-elevated rounded-full w-fit shadow-glow-advantage"
                style={{ 
                  borderWidth: '2px', 
                  borderStyle: 'solid',
                  borderColor: featuredColorValue 
                }}
              >
                <FeaturedIcon className="w-5 h-5" style={{ color: featuredColorValue }} />
                <span className="text-sm font-semibold uppercase tracking-wide" style={{ color: featuredColorValue }}>
                  {featured.industry}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                {featured.application}
              </h3>

              {/* Client */}
              {featured.client && (
                <p className="text-lg text-text-secondary mb-6">{featured.client}</p>
              )}

              {/* Description */}
              <p className="text-lg text-text-primary mb-8 max-w-2xl leading-relaxed">
                {featured.description}
              </p>

              {/* Metrics */}
              <div className="flex flex-wrap gap-6 mb-8">
                {featured.metrics.accuracy && (
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold text-trust-success-light">
                      {featured.metrics.accuracy}
                    </span>
                    <span className="text-sm text-text-secondary uppercase tracking-wide">Accuracy</span>
                  </div>
                )}
                {featured.metrics.time_reduction && (
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold text-phase2-advantage">
                      {featured.metrics.time_reduction}
                    </span>
                    <span className="text-sm text-text-secondary uppercase tracking-wide">Time Reduction</span>
                  </div>
                )}
                {featured.metrics.annual_savings && (
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold text-phase2-competitive">
                      {featured.metrics.annual_savings}
                    </span>
                    <span className="text-sm text-text-secondary uppercase tracking-wide">Annual Savings</span>
                  </div>
                )}
              </div>

              {/* CTA */}
              <button className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 hover:bg-primary-700 text-white rounded-lg font-semibold transition-all duration-300 hover:shadow-button-glow w-fit group">
                View Full Case Study
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Right Visual Indicator */}
            <div className="hidden md:flex flex-1 items-center justify-center relative">
              <div className="w-64 h-64 rounded-full bg-gradient-to-br from-phase2-advantage/20 to-primary-500/20 blur-3xl absolute"></div>
              <div className="relative z-10 text-center">
                <div className="text-8xl font-bold text-white/10 mb-4">L4</div>
                <div className="text-sm text-text-secondary uppercase tracking-wider">Multi-Head Technology</div>
              </div>
            </div>
          </div>

          {/* Hover effect border */}
          <div 
            className="absolute inset-0 rounded-2xl transition-all duration-300 pointer-events-none"
            style={{
              borderWidth: '2px',
              borderStyle: 'solid',
              borderColor: 'rgba(16, 185, 129, 0)'
            }}
          ></div>
        </div>

        {/* Grid Cases */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {grid_cases.map((caseStudy, index) => {
            const Icon = industryIcons[caseStudy.industry as keyof typeof industryIcons] || Package;
            const colorValue = industryColorValues[caseStudy.industry as keyof typeof industryColorValues] || '#60a5fa';
            const isHovered = hoveredCard === index;

            return (
              <div
                key={index}
                className="relative group cursor-pointer"
                style={{ minHeight: '300px' }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Card Background */}
                <div 
                  className={`absolute inset-0 bg-dark-surface rounded-xl border transition-all duration-300 ${
                    isHovered ? '-translate-y-3 shadow-showcase-featured' : 'shadow-card-elevation border-border-subtle'
                  }`}
                  style={isHovered ? { borderColor: colorValue } : {}}
                >
                  <div className="p-6 h-full flex flex-col">
                    {/* Industry Icon & Badge */}
                    <div 
                      className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 bg-bg-elevated rounded-full w-fit border"
                      style={{ borderColor: `${colorValue}4D` }}
                    >
                      <Icon className="w-4 h-4" style={{ color: colorValue }} />
                      <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: colorValue }}>
                        {caseStudy.industry}
                      </span>
                    </div>

                    {/* Application Title */}
                    <h4 className="text-xl font-bold text-white mb-3 leading-tight">
                      {caseStudy.application}
                    </h4>

                    {/* Key Benefit */}
                    <p className="text-sm text-phase2-advantage font-medium mb-4">
                      {caseStudy.key_benefit}
                    </p>

                    {/* Description */}
                    <p className="text-sm text-text-secondary mb-6 flex-grow leading-relaxed">
                      {caseStudy.description}
                    </p>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border-subtle">
                      {Object.entries(caseStudy.metrics).slice(0, 2).map(([key, value]) => (
                        <div key={key}>
                          <div className="text-base font-bold text-white">{value}</div>
                          <div className="text-xs text-text-secondary uppercase tracking-wide">
                            {key.replace(/_/g, ' ')}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Hover Overlay Arrow */}
                    <div className={`absolute bottom-6 right-6 transition-all duration-300 ${
                      isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                    }`}>
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: colorValue }}
                      >
                        <ArrowRight className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-lg text-text-secondary mb-6">
            Ready to transform your production capabilities?
          </p>
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-phase2-advantage hover:bg-phase2-advantage/90 text-white rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-glow-advantage group">
            Explore More Case Studies
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default EnhancedShowcase;
