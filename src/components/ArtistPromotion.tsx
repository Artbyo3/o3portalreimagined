import React from 'react'

const ArtistPromotion: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="space-y-12">
        <div className="space-y-8">
          <h2 className="text-6xl font-extrabold bg-gradient-to-r from-red-400 via-teal-400 to-blue-400 bg-clip-text text-transparent animate-pulse">
            Artbyo3
          </h2>
          <p className="text-xl text-teal-400 font-light">Digital Artist & Creative Visionary</p>
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-gray-200">
              Welcome to my digital art universe where creativity meets technology. 
              I specialize in creating immersive digital experiences that blend 
              traditional artistic principles with cutting-edge digital techniques.
            </p>
            <p className="text-lg leading-relaxed text-gray-200">
              My work explores the intersection of reality and imagination, 
              bringing to life vibrant worlds and characters that tell stories 
              beyond the canvas.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          <div className="text-center p-4 sm:p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300">
            <h3 className="text-3xl sm:text-4xl font-bold text-teal-400 mb-2">500+</h3>
            <p className="text-gray-400 text-sm">Artworks Created</p>
          </div>
          <div className="text-center p-4 sm:p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300">
            <h3 className="text-3xl sm:text-4xl font-bold text-teal-400 mb-2">50+</h3>
            <p className="text-gray-400 text-sm">Happy Clients</p>
          </div>
          <div className="text-center p-4 sm:p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300">
            <h3 className="text-3xl sm:text-4xl font-bold text-teal-400 mb-2">5+</h3>
            <p className="text-gray-400 text-sm">Years Experience</p>
          </div>
        </div>

        <div className="space-y-8">
          <h3 className="text-3xl font-bold text-white">Services</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div className="p-4 sm:p-6 bg-white/3 rounded-xl border border-white/10 hover:bg-white/8 hover:-translate-y-1 hover:border-teal-400 transition-all duration-300">
              <h4 className="text-teal-400 mb-2 text-base sm:text-lg font-semibold">Digital Illustrations</h4>
              <p className="text-gray-300 text-sm leading-relaxed">Custom digital artwork for personal and commercial use</p>
            </div>
            <div className="p-4 sm:p-6 bg-white/3 rounded-xl border border-white/10 hover:bg-white/8 hover:-translate-y-1 hover:border-teal-400 transition-all duration-300">
              <h4 className="text-teal-400 mb-2 text-base sm:text-lg font-semibold">Character Design</h4>
              <p className="text-gray-300 text-sm leading-relaxed">Unique character concepts and development</p>
            </div>
            <div className="p-4 sm:p-6 bg-white/3 rounded-xl border border-white/10 hover:bg-white/8 hover:-translate-y-1 hover:border-teal-400 transition-all duration-300">
              <h4 className="text-teal-400 mb-2 text-base sm:text-lg font-semibold">Concept Art</h4>
              <p className="text-gray-300 text-sm leading-relaxed">Visual concepts for games, films, and media</p>
            </div>
            <div className="p-4 sm:p-6 bg-white/3 rounded-xl border border-white/10 hover:bg-white/8 hover:-translate-y-1 hover:border-teal-400 transition-all duration-300">
              <h4 className="text-teal-400 mb-2 text-base sm:text-lg font-semibold">NFT Collections</h4>
              <p className="text-gray-300 text-sm leading-relaxed">Exclusive digital art collections for blockchain</p>
            </div>
          </div>
        </div>

        <div className="text-center space-y-8">
          <h3 className="text-3xl font-bold text-white">Let's Create Together</h3>
          <p className="text-gray-400 text-lg">Ready to bring your vision to life? Let's discuss your next project.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 sm:px-8 py-3 bg-gradient-to-r from-red-400 to-teal-400 text-black font-semibold rounded-full uppercase tracking-wide hover:-translate-y-1 hover:shadow-lg hover:shadow-teal-400/30 transition-all duration-300">
              Get Quote
            </button>
            <button className="px-6 sm:px-8 py-3 border-2 border-teal-400 text-teal-400 font-semibold rounded-full uppercase tracking-wide hover:bg-teal-400 hover:text-black hover:-translate-y-1 transition-all duration-300">
              View Portfolio
            </button>
          </div>
          <div className="flex gap-6 justify-center flex-wrap">
            <a href="#" className="text-gray-400 text-sm px-4 py-2 rounded-full border border-white/10 hover:text-teal-400 hover:border-teal-400 hover:bg-teal-400/10 transition-all duration-300">
              Instagram
            </a>
            <a href="#" className="text-gray-400 text-sm px-4 py-2 rounded-full border border-white/10 hover:text-teal-400 hover:border-teal-400 hover:bg-teal-400/10 transition-all duration-300">
              Twitter
            </a>
            <a href="#" className="text-gray-400 text-sm px-4 py-2 rounded-full border border-white/10 hover:text-teal-400 hover:border-teal-400 hover:bg-teal-400/10 transition-all duration-300">
              Behance
            </a>
            <a href="#" className="text-gray-400 text-sm px-4 py-2 rounded-full border border-white/10 hover:text-teal-400 hover:border-teal-400 hover:bg-teal-400/10 transition-all duration-300">
              ArtStation
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ArtistPromotion
