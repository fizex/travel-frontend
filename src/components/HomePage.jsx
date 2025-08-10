import Hero from './Hero'
import CategoryGrid from './CategoryGrid'
import FeaturedArticles from './FeaturedArticles'
import Footer from './Footer'
import { HeroBannerAd, InArticleAd, StickyBannerAd } from './GoogleAdsense'

const HomePage = () => {
  return (
    <>
      {/* Hero Banner Ad */}
      <HeroBannerAd />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Category Grid */}
      <CategoryGrid />
      
      {/* In-Article Ad */}
      <InArticleAd />
      
      {/* Featured Articles */}
      <FeaturedArticles />
      
      {/* Footer */}
      <Footer />
      
      {/* Sticky Banner Ad */}
      <div className="fixed bottom-0 left-0 right-0 z-40 p-4 bg-white/95 backdrop-blur-sm border-t">
        <div className="max-w-7xl mx-auto flex justify-center">
          <StickyBannerAd />
        </div>
      </div>
    </>
  )
}

export default HomePage

