import React from 'react'
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    product: [
      { label: 'Lightmake L4', href: '#hero' },
      { label: 'Technology', href: '#technology' },
      { label: 'Specifications', href: '#specifications' },
      { label: 'Applications', href: '#applications' }
    ],
    support: [
      { label: 'Documentation', href: '#' },
      { label: 'Installation Guide', href: '#' },
      { label: 'Troubleshooting', href: '#' },
      { label: 'Training Materials', href: '#' }
    ],
    company: [
      { label: 'About Us', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Press Kit', href: '#' },
      { label: 'Partners', href: '#' }
    ],
    legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Warranty', href: '#' },
      { label: 'Compliance', href: '#' }
    ]
  }

  const socialLinks = [
    { icon: <Github size={20} />, href: '#', label: 'GitHub' },
    { icon: <Linkedin size={20} />, href: '#', label: 'LinkedIn' },
    { icon: <Twitter size={20} />, href: '#', label: 'Twitter' }
  ]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace('#', ''))
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-gradient-to-t from-pure-black to-near-black border-t border-border-subtle">
      <div className="container py-16">
        {/* Main Footer Content */}
        <div className="grid grid-1 md:grid-2 lg:grid-6 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-text-primary mb-4">
                Lightmake L4
              </h3>
              <p className="text-text-secondary leading-relaxed mb-6">
                Revolutionary 3D printing technology with 4-head simultaneous operation, 
                semiconductor-grade precision, and unmatched performance for professional applications.
              </p>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-accent-primary" />
                <span className="text-text-secondary">sales@lightmake.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-accent-primary" />
                <span className="text-text-secondary">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-accent-primary" />
                <span className="text-text-secondary">San Francisco, CA</span>
              </div>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-text-secondary hover:text-accent-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-text-secondary hover:text-accent-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-text-secondary hover:text-accent-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-text-secondary hover:text-accent-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="card bg-gradient-to-r from-dark-surface to-hover-surface border-accent-primary/20 mb-12">
          <div className="text-center md:text-left md:flex md:items-center md:justify-between">
            <div className="mb-4 md:mb-0">
              <h4 className="text-text-primary font-semibold mb-2">
                Stay Updated with Latest Innovations
              </h4>
              <p className="text-text-secondary">
                Get notified about new features, case studies, and industry insights.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 bg-hover-surface border border-border-subtle rounded-lg text-text-primary placeholder-text-tertiary focus:outline-none focus:border-accent-primary"
              />
              <button className="btn btn-primary">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border-subtle">
          <div className="flex items-center gap-4 mb-4 md:mb-0">
            <p className="text-text-secondary text-sm">
              © {currentYear} Lightmake. All rights reserved.
            </p>
            <div className="hidden md:flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success"></div>
              <span className="text-text-secondary text-sm">System Status: Online</span>
            </div>
          </div>
          
          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                className="p-2 text-text-secondary hover:text-accent-primary hover:bg-hover-surface rounded-lg transition-all"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 pt-8 border-t border-border-subtle text-center">
          <p className="text-text-tertiary text-sm">
            Lightmake L4 is designed for professional use in industrial, educational, and research environments. 
            Specifications subject to change without notice. Images for illustration purposes only.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer