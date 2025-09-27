import React, { useState } from 'react'
import CircularMotion from './CircularMotion'
import AdvancedCircularMotion from './AdvancedCircularMotion'

const CircularMotionDemo: React.FC = () => {
  const [selectedPattern, setSelectedPattern] = useState<'spiral' | 'orbit' | 'wave' | 'mandala' | 'galaxy'>('spiral')
  const [showAdvanced, setShowAdvanced] = useState(false)

  const patterns = [
    { key: 'spiral', name: 'Spiral', icon: '🌀', description: 'Hypnotic spiral motion' },
    { key: 'orbit', name: 'Orbit', icon: '🪐', description: 'Classic orbital patterns' },
    { key: 'wave', name: 'Wave', icon: '🌊', description: 'Flowing wave motion' },
    { key: 'mandala', name: 'Mandala', icon: '🕉️', description: 'Sacred geometric patterns' },
    { key: 'galaxy', name: 'Galaxy', icon: '🌌', description: 'Cosmic galaxy formation' }
  ]

  const colorSchemes = [
    ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6'],
    ['#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4'],
    ['#8b5cf6', '#d946ef', '#ec4899', '#f59e0b', '#84cc16'],
    ['#06b6d4', '#3b82f6', '#6366f1', '#8b5cf6', '#d946ef'],
    ['#f59e0b', '#ef4444', '#ec4899', '#8b5cf6', '#10b981']
  ]

  const [selectedColors, setSelectedColors] = useState(0)

  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Circular Motion Patterns
          </h1>
          <p className="text-gray-400 text-xl mb-8">
            Interactive circular components with mesmerizing motion effects
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="flex items-center gap-2">
            <label className="text-white text-sm">Pattern:</label>
            <select
              value={selectedPattern}
              onChange={(e) => setSelectedPattern(e.target.value as any)}
              className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white text-sm"
            >
              {patterns.map(pattern => (
                <option key={pattern.key} value={pattern.key}>
                  {pattern.icon} {pattern.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-white text-sm">Colors:</label>
            <select
              value={selectedColors}
              onChange={(e) => setSelectedColors(Number(e.target.value))}
              className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white text-sm"
            >
              {colorSchemes.map((_, index) => (
                <option key={index} value={index}>
                  Scheme {index + 1}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={`px-4 py-2 rounded-lg transition-all duration-300 ${
              showAdvanced 
                ? 'bg-purple-400 text-black' 
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {showAdvanced ? 'Basic Mode' : 'Advanced Mode'}
          </button>
        </div>

        {/* Pattern Info */}
        <div className="text-center mb-8">
          <div className="text-4xl mb-2">
            {patterns.find(p => p.key === selectedPattern)?.icon}
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">
            {patterns.find(p => p.key === selectedPattern)?.name}
          </h2>
          <p className="text-gray-400">
            {patterns.find(p => p.key === selectedPattern)?.description}
          </p>
        </div>

        {/* Main Display */}
        <div className="flex justify-center mb-12">
          <div className="relative">
            {showAdvanced ? (
              <AdvancedCircularMotion
                size={600}
                pattern={selectedPattern}
                layers={8}
                dotsPerLayer={20}
                colors={colorSchemes[selectedColors]}
                speed={1.5}
                interactive={true}
                showConnections={true}
                showParticles={true}
                className="circular-interactive"
              />
            ) : (
              <CircularMotion
                size={500}
                layers={6}
                dotsPerLayer={16}
                colors={colorSchemes[selectedColors]}
                speed={1.2}
                interactive={true}
                className="circular-interactive"
              />
            )}
          </div>
        </div>

        {/* Multiple Examples */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {patterns.map((pattern, index) => (
            <div key={pattern.key} className="text-center">
              <h3 className="text-lg font-semibold text-white mb-4">
                {pattern.icon} {pattern.name}
              </h3>
              <div className="flex justify-center">
                <AdvancedCircularMotion
                  size={200}
                  pattern={pattern.key as any}
                  layers={4}
                  dotsPerLayer={12}
                  colors={colorSchemes[index % colorSchemes.length]}
                  speed={0.8}
                  interactive={false}
                  showConnections={false}
                  showParticles={false}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Basic Examples */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-white mb-4">Simple</h3>
            <CircularMotion
              size={150}
              layers={3}
              dotsPerLayer={8}
              colors={['#6366f1', '#ec4899', '#10b981']}
              speed={0.5}
              interactive={false}
            />
          </div>
          
          <div className="text-center">
            <h3 className="text-lg font-semibold text-white mb-4">Complex</h3>
            <CircularMotion
              size={150}
              layers={6}
              dotsPerLayer={20}
              colors={['#8b5cf6', '#06b6d4', '#f59e0b', '#ef4444', '#84cc16', '#ec4899']}
              speed={1.5}
              interactive={false}
            />
          </div>
          
          <div className="text-center">
            <h3 className="text-lg font-semibold text-white mb-4">Fast</h3>
            <CircularMotion
              size={150}
              layers={4}
              dotsPerLayer={16}
              colors={['#ef4444', '#f97316', '#eab308', '#22c55e']}
              speed={3}
              interactive={false}
            />
          </div>
          
          <div className="text-center">
            <h3 className="text-lg font-semibold text-white mb-4">Slow</h3>
            <CircularMotion
              size={150}
              layers={5}
              dotsPerLayer={12}
              colors={['#06b6d4', '#3b82f6', '#6366f1', '#8b5cf6', '#d946ef']}
              speed={0.3}
              interactive={false}
            />
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-16 text-center">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">How to Use</h3>
            <div className="text-gray-300 space-y-2">
              <p>• Move your mouse over the circles to see interactive effects</p>
              <p>• Each pattern creates unique motion behaviors</p>
              <p>• Colors and speeds can be customized</p>
              <p>• Perfect for loading screens, backgrounds, or decorative elements</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CircularMotionDemo
