import React from 'react'

interface NavigationProps {
  activeSection: 'promotion' | 'gallery'
  setActiveSection: (section: 'promotion' | 'gallery') => void
}

const Navigation: React.FC<NavigationProps> = ({ activeSection, setActiveSection }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-xl border-b border-white/10 px-4 sm:px-8 py-4 flex justify-between items-center">
      <div className="flex items-center space-x-2">
        <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-red-400 via-teal-400 to-blue-400 bg-clip-text text-transparent animate-pulse">
          Artbyo3
        </h1>
        <span className="text-gray-400 text-xs sm:text-sm hidden sm:block">Digital Artist</span>
      </div>
      <div className="flex space-x-2 sm:space-x-4">
        <button 
          className={`px-3 sm:px-6 py-2 rounded-full font-medium transition-all duration-300 relative overflow-hidden text-sm sm:text-base ${
            activeSection === 'promotion' 
              ? 'bg-gradient-to-r from-red-400 to-teal-400 text-black font-semibold' 
              : 'text-white hover:bg-white/10 hover:-translate-y-0.5'
          }`}
          onClick={() => setActiveSection('promotion')}
        >
          About
        </button>
        <button 
          className={`px-3 sm:px-6 py-2 rounded-full font-medium transition-all duration-300 relative overflow-hidden text-sm sm:text-base ${
            activeSection === 'gallery' 
              ? 'bg-gradient-to-r from-red-400 to-teal-400 text-black font-semibold' 
              : 'text-white hover:bg-white/10 hover:-translate-y-0.5'
          }`}
          onClick={() => setActiveSection('gallery')}
        >
          Gallery
        </button>
      </div>
    </nav>
  )
}

export default Navigation
