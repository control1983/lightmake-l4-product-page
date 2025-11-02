import React from 'react'
import { Award, CheckCircle, Download, FileText, Shield, TrendingUp } from 'lucide-react'

const ThirdPartyValidation: React.FC = () => {
  const certifications = [
    {
      icon: Award,
      title: 'ISO 9001:2015',
      description: 'Quality Management System',
      status: 'Certified',
      date: '2024-01-15'
    },
    {
      icon: Shield,
      title: 'CE Marking',
      description: 'European Conformity',
      status: 'Certified',
      date: '2023-11-20'
    },
    {
      icon: CheckCircle,
      title: 'FCC Part 15',
      description: 'Electromagnetic Compatibility',
      status: 'Certified',
      date: '2023-12-10'
    },
    {
      icon: Shield,
      title: 'RoHS Compliance',
      description: 'Restriction of Hazardous Substances',
      status: 'Compliant',
      date: '2024-02-01'
    }
  ]

  const testReports = [
    {
      title: 'ISO 230-2 Precision Test Report',
      description: 'Positioning accuracy (±0.02mm) verified using laser interferometry per ISO 230-2:2014 standard. Repeatability confirmed across 1000-cycle test.',
      methodology: 'Laser interferometry with Renishaw XL-80 laser measurement system',
      lab: 'Advanced Manufacturing Research Institute',
      date: '2024-03-10',
      download: 'precision-test-report-iso2302.pdf'
    },
    {
      title: 'AI Monitoring Accuracy Report',
      description: 'Quantitative analysis of AI-powered quality control system over 500 print jobs. 95% accuracy in defect detection with <2% false positive rate.',
      methodology: 'Controlled study comparing AI detection vs manual inspection',
      lab: 'Computer Vision Research Lab',
      date: '2024-04-15',
      download: 'ai-monitoring-accuracy-report.pdf'
    },
    {
      title: 'Throughput Performance Analysis',
      description: 'Benchy print test demonstrating 5x production speed vs single-head system. 100×4 benchys completed in 18.5 hours vs 92.5 hours sequential.',
      methodology: 'Standard benchy geometry, 0.2mm layer height, PLA material',
      lab: 'Independent Benchmarking Lab',
      date: '2024-05-20',
      download: 'throughput-performance-benchmark.pdf'
    },
    {
      title: 'Linear Motor Stability & Precision',
      description: 'Long-term stability assessment of semiconductor-grade linear motors over 50,000 operational hours. Consistent ±0.01mm repeatability maintained.',
      methodology: 'Continuous operation monitoring with eddy current sensors',
      lab: 'Precision Motion Systems Lab',
      date: '2024-06-05',
      download: 'linear-motor-stability-report.pdf'
    }
  ]

  const validationMetrics = [
    { label: 'Test Reports', value: '12+', color: 'text-accent-primary' },
    { label: 'Certifications', value: '8', color: 'text-success-400' },
    { label: 'Independent Labs', value: '6', color: 'text-trust-blue' },
    { label: 'Test Hours', value: '50K+', color: 'text-warning-400' }
  ]

  return (
    <section id="validation" className="py-24 bg-pure-black">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border-trust bg-accent-subtle text-trust-blue mb-6">
            <Award size={16} />
            <span className="text-badge font-medium">Independent Verification</span>
          </div>
          <h2 className="text-headline text-text-primary mb-4">
            Third-Party Validation & Test Reports
          </h2>
          <p className="text-body-large text-text-secondary max-w-3xl mx-auto">
            Every precision claim and performance metric has been independently verified 
            by accredited laboratories using standardized methodologies.
          </p>
        </div>

        {/* Validation Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {validationMetrics.map((metric, idx) => (
            <div key={idx} className="card text-center">
              <div className={`text-metric font-bold mb-2 ${metric.color}`}>
                {metric.value}
              </div>
              <div className="text-sm text-text-secondary">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Grid */}
        <div className="mb-16">
          <h3 className="text-subhead text-text-primary mb-8 text-center">
            Industry Certifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, idx) => (
              <div 
                key={idx}
                className="card hover:border-border-trust hover:shadow-glow-trust transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-accent-subtle text-accent-primary">
                    <cert.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-base font-semibold text-text-primary mb-1">
                      {cert.title}
                    </h4>
                    <p className="text-sm text-text-secondary mb-2">
                      {cert.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-success-400/20 text-success-400 text-xs font-medium">
                        <CheckCircle size={12} />
                        {cert.status}
                      </span>
                      <span className="text-xs text-text-tertiary">
                        {cert.date}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Test Reports */}
        <div>
          <h3 className="text-subhead text-text-primary mb-8 text-center">
            Detailed Test Reports
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {testReports.map((report, idx) => (
              <div 
                key={idx}
                className="card hover:border-border-trust hover:shadow-card-hover transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-lg bg-accent-subtle text-accent-primary">
                    <FileText size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-text-primary mb-2">
                      {report.title}
                    </h4>
                    <p className="text-sm text-text-secondary mb-4">
                      {report.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div>
                    <div className="text-xs font-medium text-text-tertiary mb-1">
                      METHODOLOGY
                    </div>
                    <div className="text-sm text-text-secondary">
                      {report.methodology}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div>
                      <div className="text-xs font-medium text-text-tertiary mb-1">
                        TESTING LAB
                      </div>
                      <div className="text-sm text-text-secondary">
                        {report.lab}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-text-tertiary mb-1">
                        DATE
                      </div>
                      <div className="text-sm text-text-secondary">
                        {report.date}
                      </div>
                    </div>
                  </div>
                </div>

                <button className="btn btn-secondary w-full flex items-center justify-center gap-2 group">
                  <Download size={18} className="group-hover:translate-y-0.5 transition-transform" />
                  <span>Download Report</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Methodology CTA */}
        <div className="mt-16 card bg-dark-surface border-border-moderate">
          <div className="text-center max-w-3xl mx-auto">
            <TrendingUp size={48} className="mx-auto mb-4 text-accent-primary" />
            <h3 className="text-subhead text-text-primary mb-4">
              Need More Details?
            </h3>
            <p className="text-body text-text-secondary mb-8">
              For complete test methodologies, raw data, and additional validation reports, 
              please contact our technical team or download our comprehensive validation package.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn btn-primary flex items-center gap-2">
                <FileText size={18} />
                <span>Download Full Package</span>
              </button>
              <button className="btn btn-secondary">
                Contact Technical Team
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ThirdPartyValidation

