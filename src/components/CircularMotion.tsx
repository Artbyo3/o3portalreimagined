import React, { useState, useEffect, useRef } from 'react'

interface CircularMotionProps {
  size?: number
  layers?: number
  dotsPerLayer?: number
  colors?: string[]
  speed?: number
  interactive?: boolean
  className?: string
}

interface Dot {
  id: number
  angle: number
  radius: number
  size: number
  color: string
  speed: number
  opacity: number
}

const CircularMotion: React.FC<CircularMotionProps> = ({
  size = 400,
  layers = 4,
  dotsPerLayer = 12,
  colors = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4'],
  speed = 1,
  interactive = true,
  className = ''
}) => {
  const [dots, setDots] = useState<Dot[]>([])
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number>()

  // Initialize dots
  useEffect(() => {
    const newDots: Dot[] = []
    let dotId = 0

    for (let layer = 0; layer < layers; layer++) {
      const layerRadius = (size * 0.3) + (layer * (size * 0.15))
      const layerSpeed = speed * (0.5 + layer * 0.3) * (layer % 2 === 0 ? 1 : -1) // Alternate directions
      const layerDots = dotsPerLayer + layer * 2 // More dots in outer layers
      const layerColor = colors[layer % colors.length]
      
      for (let i = 0; i < layerDots; i++) {
        const angle = (i / layerDots) * Math.PI * 2
        const dotSize = 3 + layer * 1.5 // Larger dots in outer layers
        const opacity = 0.6 - (layer * 0.1) // Fade outer layers
        
        newDots.push({
          id: dotId++,
          angle,
          radius: layerRadius,
          size: dotSize,
          color: layerColor,
          speed: layerSpeed,
          opacity: Math.max(0.2, opacity)
        })
      }
    }

    setDots(newDots)
  }, [size, layers, dotsPerLayer, colors, speed])

  // Mouse tracking
  useEffect(() => {
    if (!interactive) return

    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        setMousePosition({
          x: e.clientX - centerX,
          y: e.clientY - centerY
        })
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [interactive])

  // Animation loop
  useEffect(() => {
    const animate = () => {
      setDots(prevDots => 
        prevDots.map(dot => ({
          ...dot,
          angle: dot.angle + dot.speed * 0.01
        }))
      )
      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  const getDotPosition = (dot: Dot) => {
    const baseX = Math.cos(dot.angle) * dot.radius
    const baseY = Math.sin(dot.angle) * dot.radius
    
    if (!interactive) {
      return { x: baseX, y: baseY }
    }

    // Mouse influence
    const mouseInfluence = isHovered ? 0.3 : 0.1
    const mouseX = mousePosition.x * mouseInfluence
    const mouseY = mousePosition.y * mouseInfluence
    
    return {
      x: baseX + mouseX,
      y: baseY + mouseY
    }
  }

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Center glow effect */}
      <div 
        className="absolute inset-0 rounded-full opacity-20 blur-xl transition-all duration-500"
        style={{
          background: `radial-gradient(circle, ${colors[0]}40, transparent 70%)`,
          transform: isHovered ? 'scale(1.2)' : 'scale(1)'
        }}
      />
      
      {/* Dots */}
      {dots.map((dot) => {
        const position = getDotPosition(dot)
        return (
          <div
            key={dot.id}
            className="absolute rounded-full transition-all duration-300 ease-out"
            style={{
              left: '50%',
              top: '50%',
              width: dot.size,
              height: dot.size,
              backgroundColor: dot.color,
              transform: `translate(${position.x - dot.size/2}px, ${position.y - dot.size/2}px)`,
              opacity: dot.opacity,
              boxShadow: `0 0 ${dot.size * 2}px ${dot.color}60`,
              filter: isHovered ? 'brightness(1.2)' : 'brightness(1)'
            }}
          />
        )
      })}


    </div>
  )
}

export default CircularMotion
