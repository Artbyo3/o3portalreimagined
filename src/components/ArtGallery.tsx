import React, { useState, useEffect, useRef, useCallback } from 'react'

interface Artwork {
  id: number
  title: string
  category: string
  year: number
  description: string
  image: string
  featured: boolean
  tags?: string[]
  dimensions?: string
  medium?: string
  mood?: string
  energy?: number
  color?: string
}

const ArtGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'masonry' | 'floating' | 'immersive' | 'timeline'>('floating')
  const [isLoading] = useState<boolean>(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [currentArtworkIndex, setCurrentArtworkIndex] = useState<number>(0)
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(false)
  const [particleSystem, setParticleSystem] = useState<boolean>(true)
  const lightboxRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number | null>(null)

  // Enhanced artwork data with creative properties
  const artworks: Artwork[] = [
    {
      id: 1,
      title: "Digital Dreams",
      category: "digital",
      year: 2024,
      description: "A surreal exploration of digital consciousness and human emotion, blending organic forms with geometric patterns to create a visual representation of the mind's digital evolution.",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=1200&fit=crop",
      featured: true,
      tags: ["surreal", "digital", "consciousness", "abstract"],
      dimensions: "1920x2880px",
      medium: "Digital Art",
      mood: "mystical",
      energy: 8,
      color: "#6366f1"
    },
    {
      id: 2,
      title: "Neon Genesis",
      category: "cyberpunk",
      year: 2024,
      description: "Futuristic cityscape with vibrant neon lights and cyber aesthetics, capturing the essence of a digital dystopia where technology and humanity collide.",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop",
      featured: true,
      tags: ["cyberpunk", "neon", "cityscape", "futuristic"],
      dimensions: "1920x1440px",
      medium: "Digital Painting",
      mood: "energetic",
      energy: 9,
      color: "#ec4899"
    },
    {
      id: 3,
      title: "Mystic Forest",
      category: "fantasy",
      year: 2023,
      description: "Enchanted forest with magical creatures and ethereal lighting, where ancient trees whisper secrets and mystical energy flows through every leaf.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=900&fit=crop",
      featured: false,
      tags: ["fantasy", "nature", "magic", "ethereal"],
      dimensions: "1440x2160px",
      medium: "Digital Art",
      mood: "peaceful",
      energy: 4,
      color: "#10b981"
    },
    {
      id: 4,
      title: "Cosmic Wanderer",
      category: "space",
      year: 2023,
      description: "Astronaut exploring distant galaxies and cosmic phenomena, a journey through the infinite expanse of space and time.",
      image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=800&h=1000&fit=crop",
      featured: true,
      tags: ["space", "astronaut", "cosmic", "exploration"],
      dimensions: "1920x2400px",
      medium: "Digital Art",
      mood: "contemplative",
      energy: 6,
      color: "#3b82f6"
    },
    {
      id: 5,
      title: "Urban Legends",
      category: "cyberpunk",
      year: 2024,
      description: "Dark urban environment with glowing elements and mystery, where shadows hide digital ghosts and neon signs tell stories of the future.",
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=600&fit=crop",
      featured: false,
      tags: ["urban", "dark", "neon", "mystery"],
      dimensions: "1920x1440px",
      medium: "Digital Art",
      mood: "mysterious",
      energy: 7,
      color: "#8b5cf6"
    },
    {
      id: 6,
      title: "Digital Portraits",
      category: "portrait",
      year: 2024,
      description: "Contemporary digital portrait with artistic flair, capturing the essence of human emotion through digital brushstrokes and color theory.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=800&fit=crop",
      featured: false,
      tags: ["portrait", "digital", "emotion", "contemporary"],
      dimensions: "1440x1920px",
      medium: "Digital Painting",
      mood: "intimate",
      energy: 5,
      color: "#f59e0b"
    },
    {
      id: 7,
      title: "Quantum Flux",
      category: "abstract",
      year: 2024,
      description: "Abstract representation of quantum mechanics and energy flow, where particles dance in a symphony of light and color.",
      image: "https://images.unsplash.com/photo-1557683316-973673baf926?w=800&h=1000&fit=crop",
      featured: true,
      tags: ["abstract", "quantum", "energy", "flow"],
      dimensions: "1920x2400px",
      medium: "Digital Art",
      mood: "dynamic",
      energy: 10,
      color: "#06b6d4"
    },
    {
      id: 8,
      title: "Retro Wave",
      category: "retro",
      year: 2023,
      description: "Nostalgic journey through the 80s aesthetic with vibrant colors and geometric patterns that defined an era.",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600&h=900&fit=crop",
      featured: false,
      tags: ["retro", "80s", "vibrant", "nostalgic"],
      dimensions: "1440x2160px",
      medium: "Digital Art",
      mood: "nostalgic",
      energy: 8,
      color: "#ef4444"
    }
  ]

  const categories = ['all', 'digital', 'cyberpunk', 'fantasy', 'space', 'portrait', 'abstract', 'retro']
  
  // Enhanced filtering and sorting logic
  const filteredAndSortedArtworks = artworks
    .filter(artwork => {
      const matchesCategory = selectedCategory === 'all' || artwork.category === selectedCategory
      return matchesCategory
    })
    .sort((a, b) => {
      // Sort by year by default
      return b.year - a.year
    })


  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Auto-rotation for immersive mode
  useEffect(() => {
    if (isAutoRotating && viewMode === 'immersive') {
      const interval = setInterval(() => {
        setCurrentArtworkIndex(prev => (prev + 1) % filteredAndSortedArtworks.length)
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [isAutoRotating, viewMode, filteredAndSortedArtworks.length])

  // Particle system animation
  useEffect(() => {
    if (particleSystem && viewMode === 'floating') {
      const animate = () => {
        // This would be handled by CSS animations
        animationRef.current = requestAnimationFrame(animate)
      }
      animate()
      return () => {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current)
        }
      }
    }
  }, [particleSystem, viewMode])

  // Keyboard navigation
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (selectedArtwork) {
      switch (e.key) {
        case 'Escape':
          setSelectedArtwork(null)
          break
        case 'ArrowLeft':
          navigateToPrevious()
          break
        case 'ArrowRight':
          navigateToNext()
          break
      }
    }
  }, [selectedArtwork])

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  // Navigation functions
  const navigateToNext = () => {
    const currentIndex = filteredAndSortedArtworks.findIndex(art => art.id === selectedArtwork?.id)
    const nextIndex = (currentIndex + 1) % filteredAndSortedArtworks.length
    setSelectedArtwork(filteredAndSortedArtworks[nextIndex])
  }

  const navigateToPrevious = () => {
    const currentIndex = filteredAndSortedArtworks.findIndex(art => art.id === selectedArtwork?.id)
    const prevIndex = currentIndex === 0 ? filteredAndSortedArtworks.length - 1 : currentIndex - 1
    setSelectedArtwork(filteredAndSortedArtworks[prevIndex])
  }


  // Render different gallery modes
  const renderFloatingGallery = () => (
    <div className="relative min-h-screen overflow-hidden">
      {/* Particle Background */}
      {particleSystem && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full floating-particle"
              style={{
                backgroundColor: artworks[i % artworks.length]?.color || '#6366f1',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
                transform: `translate(${mousePosition.x * (0.01 + Math.random() * 0.02)}px, ${mousePosition.y * (0.01 + Math.random() * 0.02)}px)`
              }}
            />
          ))}
        </div>
      )}

      {/* Floating Artworks */}
      <div className="relative z-10">
        {filteredAndSortedArtworks.map((artwork, index) => {
          const angle = (index / filteredAndSortedArtworks.length) * Math.PI * 2
          const radius = 300 + (artwork.energy! * 20)
          const x = Math.cos(angle) * radius + window.innerWidth / 2
          const y = Math.sin(angle) * radius + window.innerHeight / 2

  return (
            <div
              key={artwork.id}
              className="absolute floating-artwork"
              style={{
                left: `${x}px`,
                top: `${y}px`,
                transform: `translate(-50%, -50%) rotate(${angle * 57.3}deg)`,
                animationDelay: `${index * 0.2}s`,
                '--artwork-color': artwork.color
              } as React.CSSProperties}
              onClick={() => setSelectedArtwork(artwork)}
            >
              <div className="relative group cursor-pointer">
                <div 
                  className="w-32 h-32 rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 hover:scale-110 hover:rotate-12"
                  style={{
                    background: `linear-gradient(135deg, ${artwork.color}20, ${artwork.color}40)`,
                    border: `2px solid ${artwork.color}60`
                  }}
                >
                  <img 
                    src={artwork.image} 
                    alt={artwork.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                
                {/* Energy Ring */}
                <div 
                  className="absolute inset-0 rounded-2xl border-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"
                  style={{ borderColor: artwork.color }}
                />
                
                {/* Title */}
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center">
                  <h3 className="text-sm font-bold text-white whitespace-nowrap" style={{ color: artwork.color }}>
                    {artwork.title}
                  </h3>
                  <div className="text-xs text-gray-400">{artwork.year}</div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )

  const renderImmersiveGallery = () => (
    <div className="relative min-h-screen overflow-hidden">
      {/* Fullscreen Artwork */}
      <div className="relative w-full h-screen">
        <img
          src={filteredAndSortedArtworks[currentArtworkIndex]?.image}
          alt={filteredAndSortedArtworks[currentArtworkIndex]?.title}
          className="w-full h-full object-cover transition-all duration-1000"
        />
        
        {/* Overlay with Info */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40">
          <div className="absolute bottom-8 left-8 right-8">
            <h2 className="text-6xl font-bold text-white mb-4">
              {filteredAndSortedArtworks[currentArtworkIndex]?.title}
        </h2>
            <p className="text-xl text-gray-300 mb-6 max-w-2xl">
              {filteredAndSortedArtworks[currentArtworkIndex]?.description}
            </p>
            <div className="flex items-center gap-4">
              <span className="px-4 py-2 bg-white/20 text-white rounded-full">
                {filteredAndSortedArtworks[currentArtworkIndex]?.category}
              </span>
              <span className="text-gray-400">
                {currentArtworkIndex + 1} / {filteredAndSortedArtworks.length}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <button
          onClick={() => setCurrentArtworkIndex(prev => prev === 0 ? filteredAndSortedArtworks.length - 1 : prev - 1)}
          className="absolute left-8 top-1/2 transform -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={() => setCurrentArtworkIndex(prev => (prev + 1) % filteredAndSortedArtworks.length)}
          className="absolute right-8 top-1/2 transform -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Auto-play Toggle */}
        <button
          onClick={() => setIsAutoRotating(!isAutoRotating)}
          className="absolute top-8 right-8 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full transition-all duration-300"
        >
          {isAutoRotating ? '⏸️ Pause' : '▶️ Auto'}
        </button>
      </div>
    </div>
  )

  const renderTimelineGallery = () => (
    <div className="relative min-h-screen py-20">
      {/* Timeline Line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-teal-400 via-purple-400 to-pink-400 transform -translate-x-1/2"></div>
      
      {/* Timeline Items */}
      <div className="relative z-10">
        {filteredAndSortedArtworks.map((artwork, index) => (
          <div
            key={artwork.id}
            className={`flex items-center mb-20 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <div className="w-1/2 px-8">
              <div 
                className="relative group cursor-pointer"
                onClick={() => setSelectedArtwork(artwork)}
              >
                <div 
                  className="rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${artwork.color}20, ${artwork.color}40)`,
                    border: `2px solid ${artwork.color}60`
                  }}
                >
                  <img 
                    src={artwork.image} 
                    alt={artwork.title}
                    className="w-full h-64 object-cover"
                    loading="lazy"
                  />
                </div>
                
                {/* Year Badge */}
                <div 
                  className="absolute -top-4 -left-4 w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-lg"
                  style={{ backgroundColor: artwork.color }}
                >
                  {artwork.year}
                </div>
              </div>
            </div>
            
            <div className="w-1/2 px-8">
              <div className="space-y-4">
                <h3 className="text-3xl font-bold text-white">{artwork.title}</h3>
                <p className="text-gray-300 text-lg leading-relaxed">{artwork.description}</p>
                <div className="flex flex-wrap gap-2">
                  {artwork.tags?.map(tag => (
                    <span 
                      key={tag} 
                      className="px-3 py-1 rounded-full text-sm"
                      style={{ 
                        backgroundColor: `${artwork.color}20`,
                        color: artwork.color,
                        border: `1px solid ${artwork.color}40`
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span>{artwork.medium}</span>
                  <span>•</span>
                  <span>{artwork.dimensions}</span>
                  <span>•</span>
                  <span>Energy: {artwork.energy}/10</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="relative min-h-screen">
      {/* Header Controls */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-red-400 via-teal-400 to-blue-400 bg-clip-text text-transparent">
                Creative Gallery
              </h2>
              <p className="text-gray-400 text-sm">Interactive Art Experience</p>
            </div>

            {/* View Mode Selector */}
            <div className="flex items-center gap-2">
              {[
                { mode: 'floating', icon: '🌌', label: 'Floating' },
                { mode: 'immersive', icon: '🎭', label: 'Immersive' },
                { mode: 'timeline', icon: '⏰', label: 'Timeline' },
                { mode: 'grid', icon: '⊞', label: 'Grid' },
                { mode: 'masonry', icon: '▦', label: 'Masonry' }
              ].map(({ mode, icon, label }) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode as any)}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                    viewMode === mode
                      ? 'bg-teal-400 text-black font-semibold'
                      : 'bg-white/5 text-white hover:bg-white/10'
                  }`}
                >
                  <span className="mr-2">{icon}</span>
                  {label}
                </button>
              ))}
            </div>

            {/* Additional Controls */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setParticleSystem(!particleSystem)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  particleSystem ? 'bg-purple-400 text-black' : 'bg-white/5 text-white'
                }`}
              >
                ✨ Particles
              </button>
              
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Gallery Content */}
      <div className="pt-20">
        {viewMode === 'floating' && renderFloatingGallery()}
        {viewMode === 'immersive' && renderImmersiveGallery()}
        {viewMode === 'timeline' && renderTimelineGallery()}
        {viewMode === 'grid' && (
          <div className="max-w-7xl mx-auto px-2 py-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-1">
              {filteredAndSortedArtworks.map((artwork, index) => (
                <div 
                  key={artwork.id} 
                  className="relative cursor-pointer transition-all duration-500 group hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-400/20 animate-fade-in-up"
                  style={{ animationDelay: `${index * 30}ms` }}
                  onClick={() => setSelectedArtwork(artwork)}
                >
                  <img 
                    src={artwork.image} 
                    alt={artwork.title} 
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    style={{ aspectRatio: 'auto' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-2 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h4 className="text-xs font-semibold mb-1 truncate">{artwork.title}</h4>
                    <p className="text-xs text-gray-300 opacity-80 truncate">{artwork.category} • {artwork.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {viewMode === 'masonry' && (
          <div className="max-w-7xl mx-auto px-2 py-8">
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-5 gap-2 space-y-2">
              {filteredAndSortedArtworks.map((artwork, index) => (
                <div 
                  key={artwork.id} 
                  className="relative cursor-pointer transition-all duration-500 group hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-400/20 animate-fade-in-up break-inside-avoid mb-2"
                  style={{ animationDelay: `${index * 30}ms` }}
                  onClick={() => setSelectedArtwork(artwork)}
                >
                  <img 
                    src={artwork.image} 
                    alt={artwork.title} 
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    style={{ aspectRatio: 'auto' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-2 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h4 className="text-xs font-semibold mb-1 truncate">{artwork.title}</h4>
                    <p className="text-xs text-gray-300 opacity-80 truncate">{artwork.category} • {artwork.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* No Results */}
      {!isLoading && filteredAndSortedArtworks.length === 0 && (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🎨</div>
          <h3 className="text-2xl font-bold text-white mb-2">No artworks found</h3>
          <p className="text-gray-400">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Enhanced Lightbox Modal with Cyberpunk Aesthetic */}
      {selectedArtwork && (
        <div 
          className="fixed inset-0 bg-black/98 backdrop-blur-sm flex items-center justify-center z-50 p-2 animate-fade-in"
          onClick={() => setSelectedArtwork(null)}
        >
          {/* Cyberpunk Grid Background */}
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(rgba(225, 222, 90, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(225, 222, 90, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px'
            }}
          />
          
          <div 
            ref={lightboxRef}
            className="bg-black/95 backdrop-blur-xl rounded-2xl max-w-7xl max-h-[98vh] overflow-hidden relative flex flex-col lg:flex-row shadow-2xl border-2 border-yellow-400/30 animate-scale-in"
            onClick={e => e.stopPropagation()}
            style={{ boxShadow: '0 0 50px rgba(225, 222, 90, 0.3)' }}
          >
            {/* Cyberpunk Header */}
            <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-yellow-400/20 via-transparent to-yellow-400/20 h-1"></div>
            
            {/* Close Button */}
            <button 
              className="absolute top-4 right-4 bg-yellow-400/20 hover:bg-yellow-400/30 text-yellow-400 text-2xl w-12 h-12 rounded-full cursor-pointer flex items-center justify-center transition-all duration-300 hover:rotate-90 z-20 border border-yellow-400/30"
              onClick={() => setSelectedArtwork(null)}
            >
              ×
            </button>

            {/* Navigation Arrows */}
            {filteredAndSortedArtworks.length > 1 && (
              <>
                <button
                  onClick={navigateToPrevious}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-yellow-400/20 hover:bg-yellow-400/30 text-yellow-400 w-12 h-12 rounded-full cursor-pointer flex items-center justify-center transition-all duration-300 z-20 border border-yellow-400/30"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={navigateToNext}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-yellow-400/20 hover:bg-yellow-400/30 text-yellow-400 w-12 h-12 rounded-full cursor-pointer flex items-center justify-center transition-all duration-300 z-20 border border-yellow-400/30"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}

            {/* Image Section */}
            <div className="lg:w-2/3 relative bg-black/50">
              <img 
                src={selectedArtwork.image} 
                alt={selectedArtwork.title} 
                className="w-full h-full max-h-[70vh] lg:max-h-[98vh] object-contain"
              />
              
              {/* Image Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4">
                <div className="flex justify-between items-center text-yellow-400 text-sm font-mono">
                  <span>{selectedArtwork.dimensions}</span>
                  <span>{selectedArtwork.medium}</span>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="lg:w-1/3 p-8 flex flex-col justify-center bg-gradient-to-br from-black/80 to-gray-900/80 border-l border-yellow-400/30">
              <div className="mb-6">
                <h3 className="text-4xl font-bold text-yellow-400 mb-3 font-mono">{selectedArtwork.title}</h3>
                <div className="flex items-center gap-4 mb-4">
                  <span className="px-3 py-1 bg-yellow-400/20 text-yellow-400 text-sm rounded-full border border-yellow-400/30 font-mono">
                    {selectedArtwork.category.toUpperCase()}
                  </span>
                  <span className="text-gray-400 font-mono">{selectedArtwork.year}</span>
                </div>
                <p className="text-gray-300 leading-relaxed mb-6 font-mono text-sm">{selectedArtwork.description}</p>
                
                {/* Tags */}
                {selectedArtwork.tags && (
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-yellow-400 mb-2 font-mono">TAGS</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedArtwork.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-yellow-400/10 text-yellow-400 text-xs rounded-full border border-yellow-400/20 font-mono">
                          {tag.toUpperCase()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button className="w-full px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-400 text-black font-bold rounded-full uppercase tracking-wide hover:-translate-y-1 hover:shadow-lg hover:shadow-yellow-400/30 transition-all duration-300 font-mono">
                  PURCHASE ARTWORK
                </button>
                <button 
                  onClick={() => {
                    const link = document.createElement('a')
                    link.href = selectedArtwork.image
                    link.download = `${selectedArtwork.title.replace(/\s+/g, '_')}.jpg`
                    link.click()
                  }}
                  className="w-full px-6 py-3 border-2 border-yellow-400 text-yellow-400 font-bold rounded-full uppercase tracking-wide hover:bg-yellow-400 hover:text-black hover:-translate-y-1 transition-all duration-300 font-mono"
                >
                  DOWNLOAD HIGH-RES
                </button>
                <button 
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: selectedArtwork.title,
                        text: selectedArtwork.description,
                        url: selectedArtwork.image
                      })
                    } else {
                      navigator.clipboard.writeText(selectedArtwork.image)
                      alert('Image URL copied to clipboard!')
                    }
                  }}
                  className="w-full px-6 py-3 border border-yellow-400/30 text-yellow-400 font-medium rounded-full hover:bg-yellow-400/10 transition-all duration-300 font-mono"
                >
                  SHARE ARTWORK
                </button>
              </div>

              {/* Navigation Info */}
              {filteredAndSortedArtworks.length > 1 && (
                <div className="mt-6 text-center text-sm text-yellow-400 font-mono">
                  {filteredAndSortedArtworks.findIndex(art => art.id === selectedArtwork.id) + 1} / {filteredAndSortedArtworks.length}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ArtGallery
