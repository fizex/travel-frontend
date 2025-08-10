import { ExternalLink, MapPin, Calendar, ShoppingBag, Plane } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const AffiliateLink = ({ 
  href, 
  children, 
  program = 'generic',
  type = 'text',
  className = '',
  showIcon = true,
  trackingData = {}
}) => {
  const handleClick = () => {
    // Track affiliate link clicks
    if (typeof gtag !== 'undefined') {
      gtag('event', 'affiliate_click', {
        affiliate_program: program,
        link_type: type,
        article_id: trackingData.articleId,
        location: trackingData.location
      })
    }
  }

  const baseClasses = "text-emerald-600 hover:text-emerald-700 font-medium transition-colors duration-200"
  const linkClasses = `${baseClasses} ${className}`

  if (type === 'button') {
    return (
      <Button 
        asChild 
        className="bg-emerald-600 hover:bg-emerald-700 text-white"
        onClick={handleClick}
      >
        <a 
          href={href} 
          target="_blank" 
          rel="nofollow sponsored"
          className="inline-flex items-center gap-2"
        >
          {children}
          {showIcon && <ExternalLink className="w-4 h-4" />}
        </a>
      </Button>
    )
  }

  if (type === 'card') {
    return (
      <Card className="p-4 hover:shadow-md transition-shadow duration-200">
        <a 
          href={href} 
          target="_blank" 
          rel="nofollow sponsored"
          className="block"
          onClick={handleClick}
        >
          {children}
        </a>
      </Card>
    )
  }

  return (
    <a 
      href={href} 
      target="_blank" 
      rel="nofollow sponsored"
      className={linkClasses}
      onClick={handleClick}
    >
      <span className="inline-flex items-center gap-1">
        {children}
        {showIcon && <ExternalLink className="w-3 h-3" />}
      </span>
    </a>
  )
}

// Predefined affiliate link components for common use cases
export const BookingLink = ({ location, checkinDate, checkoutDate, children, ...props }) => {
  const bookingUrl = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(location)}&aid=YOUR_BOOKING_AFFILIATE_ID&checkin=${checkinDate}&checkout=${checkoutDate}&utm_source=hiddenwonders&utm_medium=affiliate&utm_campaign=booking`
  
  return (
    <AffiliateLink 
      href={bookingUrl} 
      program="booking" 
      {...props}
    >
      <MapPin className="w-4 h-4" />
      {children || `Find hotels in ${location}`}
    </AffiliateLink>
  )
}

export const ViatorLink = ({ location, category, children, ...props }) => {
  const viatorUrl = `https://www.viator.com/tours/${encodeURIComponent(location)}?pid=YOUR_VIATOR_AFFILIATE_ID&utm_source=hiddenwonders&utm_medium=affiliate&utm_campaign=viator`
  
  return (
    <AffiliateLink 
      href={viatorUrl} 
      program="viator" 
      {...props}
    >
      <Calendar className="w-4 h-4" />
      {children || `Book tours in ${location}`}
    </AffiliateLink>
  )
}

export const AmazonLink = ({ productKeyword, children, ...props }) => {
  const amazonUrl = `https://amazon.com/s?k=${encodeURIComponent(productKeyword)}&tag=YOUR_AMAZON_AFFILIATE_ID&utm_source=hiddenwonders&utm_medium=affiliate&utm_campaign=amazon`
  
  return (
    <AffiliateLink 
      href={amazonUrl} 
      program="amazon" 
      {...props}
    >
      <ShoppingBag className="w-4 h-4" />
      {children || `Shop ${productKeyword}`}
    </AffiliateLink>
  )
}

export const FlightLink = ({ from, to, children, ...props }) => {
  const tripsUrl = `https://www.trip.com/flights/?locale=en_US&curr=USD&allianceid=YOUR_TRIPS_AFFILIATE_ID&from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&utm_source=hiddenwonders&utm_medium=affiliate&utm_campaign=flights`
  
  return (
    <AffiliateLink 
      href={tripsUrl} 
      program="trips" 
      {...props}
    >
      <Plane className="w-4 h-4" />
      {children || `Find flights to ${to}`}
    </AffiliateLink>
  )
}

// Affiliate disclosure component
export const AffiliateDisclosure = ({ className = '' }) => (
  <div className={`text-xs text-gray-500 bg-gray-50 p-3 rounded-lg border-l-4 border-emerald-500 ${className}`}>
    <p>
      <strong>Affiliate Disclosure:</strong> This post contains affiliate links. 
      If you make a purchase through these links, we may earn a small commission at no extra cost to you. 
      This helps support our content and allows us to continue sharing hidden travel gems with you.
    </p>
  </div>
)

// Affiliate link showcase component for multiple options
export const AffiliateShowcase = ({ location, category, className = '' }) => (
  <Card className={`p-6 bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200 ${className}`}>
    <h3 className="text-lg font-semibold text-gray-900 mb-4">Plan Your Visit to {location}</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="space-y-3">
        <h4 className="font-medium text-gray-700">Accommodation</h4>
        <BookingLink location={location} type="button" className="w-full justify-center">
          Find Hotels
        </BookingLink>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium text-gray-700">Tours & Activities</h4>
        <ViatorLink location={location} category={category} type="button" className="w-full justify-center">
          Book Tours
        </ViatorLink>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium text-gray-700">Travel Gear</h4>
        <AmazonLink productKeyword="travel gear" type="button" className="w-full justify-center">
          Shop Gear
        </AmazonLink>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium text-gray-700">Flights</h4>
        <FlightLink to={location} type="button" className="w-full justify-center">
          Find Flights
        </FlightLink>
      </div>
    </div>
    <AffiliateDisclosure className="mt-4" />
  </Card>
)

export default AffiliateLink

