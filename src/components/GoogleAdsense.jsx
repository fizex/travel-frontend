import { useEffect } from 'react'

const GoogleAdsense = ({ 
  adSlot, 
  adFormat = 'auto', 
  adLayout = '', 
  adLayoutKey = '',
  className = '',
  style = {},
  responsive = true 
}) => {
  useEffect(() => {
    try {
      // Load AdSense script if not already loaded
      if (!window.adsbygoogle) {
        const script = document.createElement('script')
        script.async = true
        script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX'
        script.crossOrigin = 'anonymous'
        document.head.appendChild(script)
        
        window.adsbygoogle = window.adsbygoogle || []
      }
      
      // Push ad to AdSense queue
      window.adsbygoogle.push({})
    } catch (error) {
      console.error('AdSense error:', error)
    }
  }, [])

  const adProps = {
    className: `adsbygoogle ${className}`,
    style: {
      display: 'block',
      ...style
    },
    'data-ad-client': 'ca-pub-XXXXXXXXXX', // Replace with your publisher ID
    'data-ad-slot': adSlot,
    'data-ad-format': adFormat,
    'data-full-width-responsive': responsive ? 'true' : 'false'
  }

  // Add layout props if provided
  if (adLayout) {
    adProps['data-ad-layout'] = adLayout
  }
  if (adLayoutKey) {
    adProps['data-ad-layout-key'] = adLayoutKey
  }

  return <ins {...adProps} />
}

// Predefined ad components for common placements
export const HeroBannerAd = ({ className = '' }) => (
  <div className={`w-full flex justify-center py-4 ${className}`}>
    <GoogleAdsense
      adSlot="1234567890"
      adFormat="horizontal"
      style={{ width: '728px', height: '90px' }}
      className="hero-banner-ad"
    />
  </div>
)

export const SidebarAd = ({ className = '' }) => (
  <div className={`w-full ${className}`}>
    <GoogleAdsense
      adSlot="2345678901"
      adFormat="rectangle"
      style={{ width: '300px', height: '250px' }}
      className="sidebar-ad"
    />
  </div>
)

export const InArticleAd = ({ className = '' }) => (
  <div className={`w-full flex justify-center py-6 ${className}`}>
    <GoogleAdsense
      adSlot="3456789012"
      adFormat="horizontal"
      style={{ width: '728px', height: '90px' }}
      className="in-article-ad"
    />
  </div>
)

export const StickyBannerAd = ({ className = '' }) => (
  <div className={`w-full ${className}`}>
    <GoogleAdsense
      adSlot="4567890123"
      adFormat="horizontal"
      style={{ width: '728px', height: '90px' }}
      className="sticky-banner-ad"
    />
  </div>
)

export const MobileBannerAd = ({ className = '' }) => (
  <div className={`w-full flex justify-center md:hidden ${className}`}>
    <GoogleAdsense
      adSlot="5678901234"
      adFormat="horizontal"
      style={{ width: '320px', height: '50px' }}
      className="mobile-banner-ad"
    />
  </div>
)

export default GoogleAdsense

