import React, { useState } from 'react'
import { ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react'

const ProductGallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const productImages = [
    {
      src: "/l4_hero_main_v2.png",
      alt: "Lightmake L4 Front View",
      title: "Front View",
      description: "Professional studio lighting showcasing the sleek design and premium build quality of the Lightmake L4"
    },
    {
      src: "/l4_side_view_v2.png", 
      alt: "Lightmake L4 Side Profile",
      title: "Side Profile",
      description: "Profile view revealing the compact design and engineering excellence of the 4-head system"
    },
    {
      src: "/l4_3quarter_view_v2.png",
      alt: "Lightmake L4 Three-Quarter View", 
      title: "Three-Quarter Angle",
      description: "Dynamic angle showing the premium materials and attention to detail in every component"
    }
  ]

  const openLightbox = (index: number) => {
    setSelectedImage(index)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setSelectedImage(null)
    document.body.style.overflow = 'unset'
  }

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return
    
    if (direction === 'prev') {
      setSelectedImage(selectedImage === 0 ? productImages.length - 1 : selectedImage - 1)
    } else {
      setSelectedImage(selectedImage === productImages.length - 1 ? 0 : selectedImage + 1)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') closeLightbox()
    if (e.key === 'ArrowLeft') navigateImage('prev')
    if (e.key === 'ArrowRight') navigateImage('next')
  }

  return (
    <section id="gallery" className="section-large bg-gradient-to-b from-near-black to-pure-black">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-subtle border border-accent-primary/20 mb-6">
            <ZoomIn className="text-accent-primary" size={20} />
            <span className="text-accent-primary font-semibold">Product Gallery</span>
          </div>
          
          <h2 className="text-headline text-text-primary mb-6">
            Premium Design, Professional Quality
          </h2>
          
          <p className="text-body-large text-text-secondary max-w-3xl mx-auto">
            Explore every angle of the Lightmake L4's innovative design, from its premium materials 
            to its precision engineering that sets new standards in 3D printing technology.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-1 md:grid-3 gap-8">
          {productImages.map((image, index) => (
            <div 
              key={index}
              className="group cursor-pointer"
              onClick={() => openLightbox(index)}
            >
              <div className="relative overflow-hidden rounded-2xl border border-border-subtle group-hover:border-accent-primary/50 transition-all duration-300">
                {/* Image */}
                <div className="aspect-video bg-dark-surface overflow-hidden">
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-near-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-semibold text-lg mb-1">{image.title}</h3>
                    <p className="text-sm opacity-90">{image.description}</p>
                  </div>
                  
                  <div className="absolute top-4 right-4 p-2 bg-accent-primary rounded-full">
                    <ZoomIn size={16} className="text-white" />
                  </div>
                </div>

                {/* Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-accent-primary/30 to-accent-hover/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Product Highlights */}
        <div className="mt-20 grid grid-1 md:grid-2 lg:grid-4 gap-8">
          <div className="card text-center">
            <div className="text-2xl font-bold text-accent-primary mb-2">Premium Materials</div>
            <div className="text-text-secondary text-sm">Aerospace-grade aluminum construction</div>
          </div>
          
          <div className="card text-center">
            <div className="text-2xl font-bold text-accent-primary mb-2">Modular Design</div>
            <div className="text-text-secondary text-sm">Easy maintenance and upgrade paths</div>
          </div>
          
          <div className="card text-center">
            <div className="text-2xl font-bold text-accent-primary mb-2">Professional Finish</div>
            <div className="text-text-secondary text-sm">Precision machining and surface treatment</div>
          </div>
          
          <div className="card text-center">
            <div className="text-2xl font-bold text-accent-primary mb-2">Compact Footprint</div>
            <div className="text-text-secondary text-sm">Optimized for any workspace</div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div 
          className="fixed inset-0 z-50 bg-pure-black/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
          onKeyDown={handleKeyDown}
          tabIndex={-1}
        >
          <div className="relative max-w-6xl w-full">
            {/* Close Button */}
            <button 
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 p-2 bg-dark-surface/80 hover:bg-hover-surface rounded-full transition-colors"
            >
              <X size={24} className="text-text-primary" />
            </button>

            {/* Navigation Buttons */}
            <button 
              onClick={(e) => {
                e.stopPropagation()
                navigateImage('prev')
              }}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 p-3 bg-dark-surface/80 hover:bg-hover-surface rounded-full transition-colors"
            >
              <ChevronLeft size={24} className="text-text-primary" />
            </button>

            <button 
              onClick={(e) => {
                e.stopPropagation()
                navigateImage('next')
              }}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 p-3 bg-dark-surface/80 hover:bg-hover-surface rounded-full transition-colors"
            >
              <ChevronRight size={24} className="text-text-primary" />
            </button>

            {/* Image */}
            <div className="bg-dark-surface rounded-2xl overflow-hidden">
              <img 
                src={productImages[selectedImage].src} 
                alt={productImages[selectedImage].alt}
                className="w-full h-auto max-h-[80vh] object-contain"
                onClick={(e) => e.stopPropagation()}
              />
              
              {/* Image Info */}
              <div className="p-6 text-center">
                <h3 className="text-text-primary text-xl font-semibold mb-2">
                  {productImages[selectedImage].title}
                </h3>
                <p className="text-text-secondary">
                  {productImages[selectedImage].description}
                </p>
              </div>
            </div>

            {/* Thumbnail Navigation */}
            <div className="flex justify-center gap-4 mt-6">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedImage(index)
                  }}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index 
                      ? 'border-accent-primary' 
                      : 'border-border-subtle hover:border-accent-primary/50'
                  }`}
                >
                  <img 
                    src={image.src} 
                    alt={image.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default ProductGallery