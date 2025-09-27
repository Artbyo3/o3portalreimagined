import { useState, useEffect, useRef, memo } from 'react'
import CircularMotion from './components/CircularMotion'

// Memoized Circular Motion Component to prevent re-renders
const MemoizedCircularMotion = memo(() => (
  <div className="flex justify-center mt-8">
    <CircularMotion
      size={300}
      layers={5}
      dotsPerLayer={12}
      colors={['#e1de5a', '#6366f1', '#ec4899', '#10b981', '#8b5cf6']}
      speed={1.2}
      interactive={true}
      className="opacity-80 hover:opacity-100 transition-opacity duration-300"
    />
  </div>
))

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isGalleryOpen, setIsGalleryOpen] = useState(false)
  const [dragStart, setDragStart] = useState(0)
  const [dragEnd, setDragEnd] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [glitchActive, setGlitchActive] = useState(false)
  const [selectedImage, setSelectedImage] = useState<{ src: string; index: number } | null>(null)
  const [isTransitioning, setIsTransitioning] = useState(false)

  // Steins;Gate inspired artwork
  const backgroundImages = [
    "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1920&h=1080&fit=crop",
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&h=1080&fit=crop",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop",
    "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=1920&h=1080&fit=crop",
    "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=1920&h=1080&fit=crop"
  ]


  // Mouse tracking for parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Glitch effects
  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setGlitchActive(true)
      setTimeout(() => setGlitchActive(false), 200)
    }, 3000)
    return () => clearInterval(glitchInterval)
  }, [])

  // Lock scroll when gallery is open
  useEffect(() => {
    if (isGalleryOpen) {
      // Prevent background scrolling
      document.body.style.overflow = 'hidden'
    } else {
      // Restore scrolling
      document.body.style.overflow = 'unset'
    }
    
    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isGalleryOpen])


  // Cambiar slide automáticamente cada 5 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % backgroundImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [backgroundImages.length])

  // Smooth navigation functions for lightbox
  const navigateToNextImage = () => {
    if (selectedImage && !isTransitioning) {
      setIsTransitioning(true)
      const nextIndex = (selectedImage.index + 1) % backgroundImages.length
      
      // Smooth transition with longer duration
      setTimeout(() => {
        setSelectedImage({ src: backgroundImages[nextIndex], index: nextIndex })
        setTimeout(() => setIsTransitioning(false), 200)
      }, 150)
    }
  }

  const navigateToPreviousImage = () => {
    if (selectedImage && !isTransitioning) {
      setIsTransitioning(true)
      const prevIndex = selectedImage.index === 0 ? backgroundImages.length - 1 : selectedImage.index - 1
      
      // Smooth transition with longer duration
      setTimeout(() => {
        setSelectedImage({ src: backgroundImages[prevIndex], index: prevIndex })
        setTimeout(() => setIsTransitioning(false), 200)
      }, 150)
    }
  }

  // Vertical scroll-based navigation with smooth transitions
  const handleWheel = (e: WheelEvent) => {
    if (!selectedImage || isTransitioning) return
    
    e.preventDefault()
    
    // Add a small delay to prevent rapid scrolling
    if (Math.abs(e.deltaY) > 10) {
      if (e.deltaY > 0) {
        // Scroll down - next image
        navigateToNextImage()
      } else if (e.deltaY < 0) {
        // Scroll up - previous image
        navigateToPreviousImage()
      }
    }
  }

  // Vertical touch/swipe navigation
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0]
    setDragStart(touch.clientY) // Changed to clientY for vertical
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!selectedImage || isTransitioning) return
    
    const touch = e.changedTouches[0]
    const diff = dragStart - touch.clientY // Changed to clientY for vertical
    
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        // Swipe up - next image
        navigateToNextImage()
      } else {
        // Swipe down - previous image
        navigateToPreviousImage()
      }
    }
  }

  // Keyboard and wheel navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage) {
        switch (e.key) {
          case 'Escape':
            setSelectedImage(null)
            break
          case 'ArrowLeft':
            navigateToPreviousImage()
            break
          case 'ArrowRight':
            navigateToNextImage()
            break
        }
      }
    }
    
    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('wheel', handleWheel, { passive: false })
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('wheel', handleWheel)
    }
  }, [selectedImage, isTransitioning])

  // Manejar deslizamiento del slider
  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    setDragStart(clientX)
  }

  const handleDragEnd = (e: React.MouseEvent | React.TouchEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    setDragEnd(clientX)
    const diff = dragStart - clientX
    
    if (Math.abs(diff) > 50) { // Mínimo de 50px para activar
      if (diff > 0) {
        // Deslizar hacia la izquierda - abrir galería
        setIsGalleryOpen(true)
      } else {
        // Deslizar hacia la derecha - cerrar galería
        setIsGalleryOpen(false)
      }
    }
  }

  // Manejar deslizamiento desde cualquier parte de la pantalla
  const handleMainAreaSwipe = (e: React.MouseEvent | React.TouchEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const diff = dragStart - clientX
    
    if (Math.abs(diff) > 80) { // Mínimo de 80px para activar desde el área principal
      if (diff > 0) {
        // Deslizar hacia la izquierda - abrir galería
        setIsGalleryOpen(true)
      }
    }
  }

  return (
    <div className="min-h-screen bg-black overflow-hidden">
      {/* Multi-layered Parallax Background */}
      <div className="fixed inset-0 z-0">
        {/* Base layer - Digital noise */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-black to-slate-800"></div>
        
        {/* Grid overlay */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(225, 222, 90, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(225, 222, 90, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
          }}
        ></div>
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full matrix-particle"
              style={{
                backgroundColor: '#e1de5a',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
                transform: `translate(${mousePosition.x * (0.01 + Math.random() * 0.02)}px, ${mousePosition.y * (0.01 + Math.random() * 0.02)}px)`
              }}
            ></div>
          ))}
        </div>

        {/* Digital rain effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div
              key={`rain-${i}`}
              className="absolute text-xs font-mono digital-rain"
              style={{
                color: 'rgba(225, 222, 90, 0.3)',
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            >
              {String.fromCharCode(0x30A0 + Math.random() * 96)}
            </div>
          ))}
        </div>
      </div>

      {/* Main slideshow area */}
      <div 
        className="relative min-h-screen overflow-hidden cursor-pointer"
        onMouseDown={handleDragStart}
        onMouseUp={handleMainAreaSwipe}
        onTouchStart={handleDragStart}
        onTouchEnd={handleMainAreaSwipe}
      >
        {/* Slideshow with glitch effects */}
        <div className="absolute inset-0 z-0">
          {backgroundImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={image}
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-cover"
                style={{
                  filter: glitchActive 
                    ? 'hue-rotate(90deg) contrast(1.2) saturate(1.5) blur(2px)' 
                    : 'blur(1px)',
                  transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`,
                  clipPath: 'inset(5px)'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-transparent to-cyan-900/40"></div>
              
              {/* Glitch overlay */}
              {glitchActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 via-transparent to-purple-400/20 animate-pulse"></div>
              )}
            </div>
          ))}
        </div>


        {/* Main title with Steins;Gate styling - Bottom Left Corner */}
        <div className="absolute bottom-8 left-8 z-10">
          <div className="relative">
              <h1 
                className={`text-7xl md:text-9xl lg:text-[12rem] font-bold cyber-glow ${
                  glitchActive ? 'glitch-effect' : ''
                }`}
                style={{
                  color: '#e1de5a',
                  textShadow: '0 0 20px rgba(225, 222, 90, 0.5), 0 0 40px rgba(225, 222, 90, 0.3)',
                  transform: `translate(${mousePosition.x * 0.005}px, ${mousePosition.y * 0.005}px)`
                }}
              >
                Artbyo3
              </h1>
            {/* Glitch effect overlay */}
            {glitchActive && (
              <div className="absolute inset-0 text-7xl md:text-9xl lg:text-[12rem] font-bold glitch-effect" style={{ color: 'rgba(225, 222, 90, 0.3)' }}>
                Artbyo3
              </div>
            )}
          </div>
          
          {/* Subtitle */}
          <p className="text-lg mt-2 font-mono terminal-cursor" style={{ color: 'rgba(225, 222, 90, 0.8)' }}>
            Digital Consciousness • Worldline 0.337187
          </p>
        </div>

        {/* Scan line effect for title area */}
        <div className="absolute bottom-8 left-8 right-8 h-2 z-5 pointer-events-none">
          <div 
            className="w-full h-full opacity-30"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(225, 222, 90, 0.8), transparent)',
              animation: 'scan-line 3s linear infinite'
            }}
          ></div>
        </div>

        {/* Gallery slider with cyberpunk styling */}
        <div 
          className={`fixed right-0 top-0 h-full w-1/2 lg:w-2/3 xl:w-3/4 bg-black/80 backdrop-blur-xl border-l transition-transform duration-500 z-20 ${
            isGalleryOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{ borderColor: 'rgba(225, 222, 90, 0.3)' }}
          onMouseDown={handleDragStart}
          onMouseUp={handleDragEnd}
          onTouchStart={handleDragStart}
          onTouchEnd={handleDragEnd}
        >
          {/* Gallery header */}
          <div className="p-6 border-b" style={{ borderColor: 'rgba(225, 222, 90, 0.3)' }}>
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold font-mono" style={{ color: '#e1de5a' }}>GALLERY.EXE</h2>
                <p className="text-sm font-mono" style={{ color: 'rgba(225, 222, 90, 0.7)' }}>Digital Art Collection</p>
              </div>
              <button
                onClick={() => setIsGalleryOpen(false)}
                className="text-2xl transition-colors duration-300 font-mono hover:opacity-70"
                style={{ color: 'rgba(225, 222, 90, 0.7)' }}
              >
                [×]
              </button>
            </div>
          </div>
          
          {/* Gallery grid */}
          <div className="p-6 h-full overflow-y-auto" style={{ height: 'calc(100vh - 120px)' }}>
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {backgroundImages.map((image, index) => (
                <div 
                  key={index} 
                  className="group cursor-pointer"
                  onClick={() => setSelectedImage({ src: image, index })}
                >
                  <div className="relative overflow-hidden rounded-lg border transition-all duration-300 hover:opacity-80 hover:scale-105" style={{ borderColor: 'rgba(225, 222, 90, 0.2)' }}>
                    <img
                      src={image}
                      alt={`Arte ${index + 1}`}
                      className="w-full h-40 lg:h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute bottom-2 left-2 text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ color: '#e1de5a' }}>
                      ART_{String(index + 1).padStart(3, '0')}
                    </div>
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-8 h-8 bg-yellow-400/20 rounded-full flex items-center justify-center border border-yellow-400/30">
                        <svg className="w-4 h-4 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Swipe indicator with cyberpunk styling */}
        <div className="absolute bottom-8 right-8 z-10">
          <div className="bg-black/60 backdrop-blur-sm border rounded-lg p-3 hover:opacity-80 transition-all duration-300" style={{ borderColor: 'rgba(225, 222, 90, 0.3)' }}>
            <p className="text-sm font-mono" style={{ color: '#e1de5a' }}>
              [SWIPE_LEFT] → GALLERY
            </p>
          </div>
        </div>

      </div>

      {/* Artist Info Section - Cyberpunk styled */}
      <div className="relative bg-black border-t" style={{ borderColor: 'rgba(225, 222, 90, 0.3)' }}>
        <div className="max-w-6xl mx-auto px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Artist Info */}
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold mb-3 font-mono" style={{ color: '#e1de5a' }}>ARTBYO3.DIGITAL</h3>
              <p className="text-lg mb-4 font-mono" style={{ color: 'rgba(225, 222, 90, 0.8)' }}>Digital Artist & Time Traveler</p>
              <p className="text-sm max-w-lg leading-relaxed font-mono" style={{ color: 'rgba(225, 222, 90, 0.7)' }}>
                Creating immersive digital experiences that transcend reality. 
                Specializing in cyberpunk aesthetics, digital consciousness, 
                and art that exists across multiple worldlines.
              </p>
            </div>
            
            {/* Social Media Links */}
            <div className="flex flex-wrap gap-4 justify-center md:justify-end">
              {['INSTAGRAM', 'TWITTER', 'BEHANCE', 'ARTSTATION', 'DRIBBBLE'].map((platform) => (
                <a 
                  key={platform}
                  href="#" 
                  className="bg-black/60 border px-4 py-2 rounded-lg text-xs font-mono transition-all duration-300 hover:opacity-80"
                  style={{ borderColor: 'rgba(225, 222, 90, 0.3)', color: '#e1de5a' }}
                >
                  {platform}
                </a>
              ))}
            </div>
          </div>
          
          {/* Circular Motion Component */}
          <MemoizedCircularMotion />
        </div>
      </div>

      {/* Scroll-based Artwork Viewer */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Close Button */}
          <button 
            className="absolute top-6 right-6 bg-black/50 hover:bg-black/70 text-white text-3xl w-12 h-12 rounded-full cursor-pointer flex items-center justify-center transition-all duration-300 z-20"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>

          {/* Vertical Preview Images */}
          {backgroundImages.length > 1 && (
            <>
              {/* Previous Image Preview (Top) */}
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-24 h-16 opacity-40 hover:opacity-70 transition-all duration-300 z-10 group">
                <img
                  src={backgroundImages[selectedImage.index === 0 ? backgroundImages.length - 1 : selectedImage.index - 1]}
                  alt="Previous"
                  className="w-full h-full object-cover rounded-lg border border-white/30 shadow-lg"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-lg group-hover:bg-black/40 transition-colors duration-300">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                  </svg>
                </div>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 text-white text-xs font-mono bg-black/60 px-2 py-1 rounded">
                  PREV
                </div>
              </div>

              {/* Next Image Preview (Bottom) */}
              <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-24 h-16 opacity-40 hover:opacity-70 transition-all duration-300 z-10 group">
                <img
                  src={backgroundImages[(selectedImage.index + 1) % backgroundImages.length]}
                  alt="Next"
                  className="w-full h-full object-cover rounded-lg border border-white/30 shadow-lg"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-lg group-hover:bg-black/40 transition-colors duration-300">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 text-white text-xs font-mono bg-black/60 px-2 py-1 rounded">
                  NEXT
                </div>
              </div>
            </>
          )}

          {/* Main Image Container */}
          <div className="relative max-w-7xl max-h-[90vh] flex items-center justify-center">
            <div className="relative">
              {/* Current Image with smooth transitions */}
              <div className="relative overflow-hidden">
                <img 
                  src={selectedImage.src} 
                  alt={`Artwork ${selectedImage.index + 1}`}
                  className={`max-w-full max-h-full object-contain transition-all duration-500 ease-in-out transform ${
                    isTransitioning 
                      ? 'opacity-0 scale-95 blur-sm' 
                      : 'opacity-100 scale-100 blur-0'
                  }`}
                  onClick={e => e.stopPropagation()}
                />
                
                {/* Loading overlay during transition */}
                {isTransitioning && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  </div>
                )}
              </div>
              
              {/* Vertical Scroll Indicator */}
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black/60 backdrop-blur-sm text-white px-6 py-3 rounded-full font-mono text-sm border border-white/20">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                  </svg>
                  <span>Scroll vertically to navigate</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Info Bar */}
          <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm p-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h3 className="text-white font-mono text-lg">ART_{String(selectedImage.index + 1).padStart(3, '0')}</h3>
                <span className="text-gray-400 font-mono text-sm">1920x1080px</span>
              </div>
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={(e) => {
                    e.stopPropagation()
                    const link = document.createElement('a')
                    link.href = selectedImage.src
                    link.download = `ART_${String(selectedImage.index + 1).padStart(3, '0')}.jpg`
                    link.click()
                  }}
                  className="px-4 py-2 bg-yellow-400 text-black font-mono text-sm rounded hover:bg-yellow-300 transition-colors duration-200"
                >
                  DOWNLOAD
                </button>
                
                {backgroundImages.length > 1 && (
                  <span className="text-gray-400 font-mono text-sm">
                    {selectedImage.index + 1} / {backgroundImages.length}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
