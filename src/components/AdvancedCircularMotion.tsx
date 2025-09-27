import React, { useState, useEffect, useRef } from 'react'

interface AdvancedCircularMotionProps {
  size?: number
  pattern?: 'spiral' | 'orbit' | 'wave' | 'mandala' | 'galaxy'
  layers?: number
  dotsPerLayer?: number
  colors?: string[]
  speed?: number
  interactive?: boolean
  showConnections?: boolean
  showParticles?: boolean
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
  layer: number
  phase: number
}

const AdvancedCircularMotion: React.FC<AdvancedCircularMotionProps> = ({
  size = 500,
  pattern = 'spiral',
  layers = 6,
  dotsPerLayer = 16,
  colors = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4', '#ef4444', '#84cc16'],
  speed = 1,
  interactive = true,
  showConnections = true,
  showParticles = true,
  className = ''
}) => {
  const [dots, setDots] = useState<Dot[]>([])
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const [time, setTime] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number>()

  // Initialize dots based on pattern
  useEffect(() => {
    const newDots: Dot[] = []
    let dotId = 0

    for (let layer = 0; layer < layers; layer++) {
      const layerDots = dotsPerLayer + layer * 3
      const layerColor = colors[layer % colors.length]
      const layerSpeed = speed * (0.3 + layer * 0.2)
      
      for (let i = 0; i < layerDots; i++) {
        let angle, radius, size, opacity, phase

        switch (pattern) {
          case 'spiral':
            angle = (i / layerDots) * Math.PI * 2 + layer * 0.5
            radius = (size * 0.1) + (layer * (size * 0.12)) + Math.sin(time * 0.01 + layer) * 20
            size = 2 + layer * 1.2 + Math.sin(time * 0.02 + i) * 2
            opacity = 0.8 - (layer * 0.1)
            phase = i * 0.1
            break

          case 'orbit':
            angle = (i / layerDots) * Math.PI * 2
            radius = (size * 0.15) + (layer * (size * 0.1))
            size = 3 + layer * 1.5
            opacity = 0.7 - (layer * 0.08)
            phase = layer * 0.5
            break

          case 'wave':
            angle = (i / layerDots) * Math.PI * 2
            radius = (size * 0.2) + (layer * (size * 0.08)) + Math.sin(angle * 3 + time * 0.01) * 30
            size = 2.5 + layer * 1.3
            opacity = 0.6 - (layer * 0.06)
            phase = angle * 2
            break

          case 'mandala':
            angle = (i / layerDots) * Math.PI * 2 + layer * Math.PI / 4
            radius = (size * 0.1) + (layer * (size * 0.15))
            size = 2 + layer * 1.8
            opacity = 0.9 - (layer * 0.12)
            phase = layer * Math.PI / 3
            break

          case 'galaxy':
            angle = (i / layerDots) * Math.PI * 2 + layer * 0.3
            radius = (size * 0.05) + (layer * (size * 0.18)) + Math.random() * 20
            size = 1.5 + layer * 1.2 + Math.random() * 2
            opacity = 0.8 - (layer * 0.1) - Math.random() * 0.3
            phase = Math.random() * Math.PI * 2
            break

          default:
            angle = (i / layerDots) * Math.PI * 2
            radius = (size * 0.2) + (layer * (size * 0.1))
            size = 3 + layer * 1.5
            opacity = 0.7 - (layer * 0.1)
            phase = 0
        }

        newDots.push({
          id: dotId++,
          angle,
          radius,
          size: Math.max(1, size),
          color: layerColor,
          speed: layerSpeed * (layer % 2 === 0 ? 1 : -1), // Alternate directions
          opacity: Math.max(0.1, opacity),
          layer,
          phase
        })
      }
    }

    setDots(newDots)
  }, [size, pattern, layers, dotsPerLayer, colors, speed, time])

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
    const animate = (currentTime: number) => {
      setTime(currentTime * 0.001)
      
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
    let baseX = Math.cos(dot.angle) * dot.radius
    let baseY = Math.sin(dot.angle) * dot.radius

    // Apply pattern-specific transformations
    switch (pattern) {
      case 'spiral':
        baseX += Math.cos(dot.angle * 2 + time) * 10
        baseY += Math.sin(dot.angle * 2 + time) * 10
        break
      case 'wave':
        baseX += Math.sin(dot.angle * 4 + time * 2) * 15
        baseY += Math.cos(dot.angle * 4 + time * 2) * 15
        break
      case 'mandala':
        baseX += Math.cos(dot.angle * 3 + time) * 8
        baseY += Math.sin(dot.angle * 3 + time) * 8
        break
      case 'galaxy':
        baseX += Math.sin(time + dot.phase) * 25
        baseY += Math.cos(time + dot.phase) * 25
        break
    }

    if (!interactive) {
      return { x: baseX, y: baseY }
    }

    // Mouse influence
    const mouseInfluence = isHovered ? 0.4 : 0.15
    const mouseX = mousePosition.x * mouseInfluence * (1 - dot.layer / layers)
    const mouseY = mousePosition.y * mouseInfluence * (1 - dot.layer / layers)
    
    return {
      x: baseX + mouseX,
      y: baseY + mouseY
    }
  }

  const getConnections = () => {
    if (!showConnections) return []
    
    const connections = []
    const centerDots = dots.filter(dot => dot.layer === 0)
    
    // Connect center dots
    for (let i = 0; i < centerDots.length; i++) {
      const current = centerDots[i]
      const next = centerDots[(i + 1) % centerDots.length]
      const currentPos = getDotPosition(current)
      const nextPos = getDotPosition(next)
      
      connections.push({
        x1: size/2 + currentPos.x,
        y1: size/2 + currentPos.y,
        x2: size/2 + nextPos.x,
        y2: size/2 + nextPos.y,
        color: current.color,
        opacity: 0.3
      })
    }

    return connections
  }

  return (
    <div
      ref={containerRef}
      className={`relative circular-container ${className}`}
      style={{ width: size, height: size }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background glow */}
      <div 
        className="absolute inset-0 rounded-full opacity-20 blur-3xl transition-all duration-1000"
        style={{
          background: `radial-gradient(circle, ${colors[0]}30, transparent 70%)`,
          transform: isHovered ? 'scale(1.3)' : 'scale(1)'
        }}
      />

      {/* Particle effects */}
      {showParticles && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full floating-particle"
              style={{
                backgroundColor: colors[i % colors.length],
                left: `${50 + Math.sin(time + i) * 30}%`,
                top: `${50 + Math.cos(time + i) * 30}%`,
                animationDelay: `${i * 0.2}s`,
                opacity: 0.6
              }}
            />
          ))}
        </div>
      )}

      {/* Connection lines */}
      {showConnections && (
        <svg
          className="absolute inset-0 pointer-events-none"
          style={{ width: size, height: size }}
        >
          {getConnections().map((connection, index) => (
            <line
              key={`connection-${index}`}
              x1={connection.x1}
              y1={connection.y1}
              x2={connection.x2}
              y2={connection.y2}
              stroke={connection.color}
              strokeWidth="1"
              opacity={connection.opacity}
              className="circular-connection"
            />
          ))}
        </svg>
      )}

      {/* Dots */}
      {dots.map((dot) => {
        const position = getDotPosition(dot)
        const distance = Math.sqrt(position.x * position.x + position.y * position.y)
        const scale = isHovered ? 1.2 : 1
        const glowIntensity = Math.max(0.3, 1 - distance / (size / 2))
        
        return (
          <div
            key={dot.id}
            className="absolute rounded-full circular-dot transition-all duration-300 ease-out"
            style={{
              left: '50%',
              top: '50%',
              width: dot.size * scale,
              height: dot.size * scale,
              backgroundColor: dot.color,
              transform: `translate(${position.x - (dot.size * scale)/2}px, ${position.y - (dot.size * scale)/2}px)`,
              opacity: dot.opacity * glowIntensity,
              boxShadow: `0 0 ${dot.size * 3}px ${dot.color}60`,
              filter: isHovered ? 'brightness(1.3)' : 'brightness(1)',
              zIndex: layers - dot.layer
            }}
          />
        )
      })}

      {/* Center element */}
      <div
        className="absolute top-1/2 left-1/2 w-6 h-6 rounded-full circular-center transition-all duration-500"
        style={{
          backgroundColor: colors[0],
          transform: 'translate(-50%, -50%)',
          boxShadow: `0 0 30px ${colors[0]}80`,
          scale: isHovered ? '1.8' : '1'
        }}
      />

      {/* Pattern indicator */}
      <div className="absolute top-4 left-4 text-white text-sm font-mono opacity-60">
        {pattern.toUpperCase()}
      </div>
    </div>
  )
}

export default AdvancedCircularMotion
