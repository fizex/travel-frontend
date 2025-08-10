import { Button } from '@/components/ui/button'
import { ArrowRight, MapPin, Camera, Compass } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center">
          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Discover the World's
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
              Hidden Wonders
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            From forgotten ruins to secret natural pools, explore extraordinary destinations 
            that most travelers never discover.
          </p>

          {/* Feature Icons */}
          <div className="flex justify-center items-center space-x-8 mb-12">
            <div className="flex items-center space-x-2 text-emerald-400">
              <MapPin className="h-5 w-5" />
              <span className="text-sm font-medium">Hidden Locations</span>
            </div>
            <div className="flex items-center space-x-2 text-emerald-400">
              <Camera className="h-5 w-5" />
              <span className="text-sm font-medium">Stunning Photography</span>
            </div>
            <div className="flex items-center space-x-2 text-emerald-400">
              <Compass className="h-5 w-5" />
              <span className="text-sm font-medium">Expert Guides</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 text-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Start Exploring
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white hover:text-slate-900 px-8 py-3 text-lg font-semibold transition-all duration-300"
            >
              View Featured Destinations
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-400">500+</div>
              <div className="text-sm text-gray-400 mt-1">Hidden Destinations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-400">50+</div>
              <div className="text-sm text-gray-400 mt-1">Countries Covered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-400">10K+</div>
              <div className="text-sm text-gray-400 mt-1">Travel Photos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-400">25K+</div>
              <div className="text-sm text-gray-400 mt-1">Monthly Readers</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero

