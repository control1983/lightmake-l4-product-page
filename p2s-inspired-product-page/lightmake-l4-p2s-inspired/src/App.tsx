import React from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import KeyHighlights from './components/KeyHighlights'
import SocialProof from './components/SocialProof'
import EnhancedShowcase from './components/EnhancedShowcase'
import VideoHub from './components/VideoHub'
import CompetitiveComparison from './components/CompetitiveComparison'
import MaterialsDatabase from './components/MaterialsDatabase'
import InteractiveROICalculator from './components/InteractiveROICalculator'
import FeaturesGrid from './components/FeaturesGrid'
import TechnologySection from './components/TechnologySection'
import ApplicationsShowcase from './components/ApplicationsShowcase'
import ProductGallery from './components/ProductGallery'
import PricingSection from './components/PricingSection'
import Specifications from './components/Specifications'
import ThirdPartyValidation from './components/ThirdPartyValidation'
import CallToAction from './components/CallToAction'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <HeroSection />
        <KeyHighlights />
        <SocialProof />
        <EnhancedShowcase />
        <VideoHub />
        <CompetitiveComparison />
        <MaterialsDatabase />
        <InteractiveROICalculator />
        <FeaturesGrid />
        <TechnologySection />
        <ApplicationsShowcase />
        <ProductGallery />
        <PricingSection />
        <ThirdPartyValidation />
        <Specifications />
        <CallToAction />
      </main>
      <Footer />
    </div>
  )
}

export default App
