import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { MapPin, Clock, Eye, Calendar, Share2, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { SidebarAd, InArticleAd } from './GoogleAdsense'
import { AffiliateShowcase, AffiliateDisclosure } from './AffiliateLink'
import Footer from './Footer'

const ArticlePage = () => {
  const { id } = useParams()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        // For now, we'll use mock data since we don't have real articles yet
        const mockArticles = {
          '1': {
            id: 1,
            title: "The Forgotten Underground City of Derinkuyu",
            excerpt: "Beneath the rolling hills of Cappadocia lies a massive underground city that once housed 20,000 people. Discover the secrets of this ancient marvel.",
            content: `
              <p>Deep beneath the rolling hills of Cappadocia, Turkey, lies one of the world's most extraordinary archaeological wonders: the underground city of Derinkuyu. This subterranean marvel, carved entirely from volcanic rock, once housed up to 20,000 people and extends 18 stories deep into the earth.</p>

              <h2>A Hidden World Beneath Our Feet</h2>
              <p>Discovered accidentally in 1963 when a local resident was renovating his home, Derinkuyu represents one of humanity's most ambitious underground construction projects. The city features an intricate network of tunnels, rooms, and ventilation shafts that demonstrate remarkable ancient engineering.</p>

              <p>The underground city includes:</p>
              <ul>
                <li>Living quarters for thousands of residents</li>
                <li>Stables for livestock</li>
                <li>Churches and religious spaces</li>
                <li>Storage rooms for food and wine</li>
                <li>Schools and meeting halls</li>
                <li>A sophisticated ventilation system</li>
              </ul>

              <h2>Engineering Marvel of the Ancient World</h2>
              <p>What makes Derinkuyu truly remarkable is its sophisticated design. The city features over 600 entrances from the surface, each hidden and easily defensible. Massive stone doors, weighing up to 500 kilograms, could be rolled into place to seal off sections of the city from invaders.</p>

              <p>The ventilation system is perhaps the most impressive feature, with over 15,000 shafts providing fresh air to all levels of the city. Some of these shafts extend over 55 meters deep, ensuring that even the lowest levels received adequate airflow.</p>

              <h2>A Refuge Through the Ages</h2>
              <p>Archaeological evidence suggests that Derinkuyu was first carved out by the Phrygians in the 8th-7th centuries BCE, but it was later expanded and used by early Christians fleeing Roman persecution. The city provided perfect refuge during times of conflict, allowing entire communities to disappear underground for months at a time.</p>

              <p>The Christians added their own touches to the city, including several churches and religious symbols carved into the walls. These underground sanctuaries allowed them to practice their faith in secret, away from the prying eyes of Roman authorities.</p>

              <h2>Visiting Derinkuyu Today</h2>
              <p>Today, visitors can explore eight levels of this underground wonder, though only a small portion of the city is open to the public. The narrow tunnels and low ceilings can be challenging for those with claustrophobia, but the experience of walking through this ancient underground metropolis is truly unforgettable.</p>

              <p>The best time to visit is during the shoulder seasons of spring and fall when temperatures are mild and crowds are smaller. Guided tours are available and highly recommended to fully appreciate the historical significance and engineering marvels of this hidden world.</p>
            `,
            category: "Historical Oddities",
            location: "Cappadocia",
            country: "Turkey",
            read_time: 8,
            views: 12500,
            created_at: "2024-01-15T10:00:00Z",
            featured_image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
            seo_keywords: "Derinkuyu underground city, Cappadocia hidden sites, ancient underground cities Turkey, historical oddities Turkey",
            meta_description: "Explore the mysterious underground city of Derinkuyu in Cappadocia, Turkey - a hidden world that once housed 20,000 people beneath the earth."
          },
          '2': {
            id: 2,
            title: "Hidden Cenotes of the Yucatan Peninsula",
            excerpt: "Beyond the famous tourist spots lie pristine cenotes known only to locals. Crystal-clear waters and stunning limestone formations await.",
            content: `
              <p>The Yucatan Peninsula is famous for its cenotes - natural sinkholes filled with crystal-clear freshwater. While places like Cenote Dos Ojos and Gran Cenote attract thousands of visitors daily, there exists a hidden world of pristine cenotes known only to local communities and adventurous travelers willing to venture off the beaten path.</p>

              <h2>What Are Cenotes?</h2>
              <p>Cenotes are natural pits or sinkholes resulting from the collapse of limestone bedrock that exposes groundwater underneath. The Maya considered these sacred portals to the underworld, and many cenotes contain archaeological artifacts and even human remains from ancient rituals.</p>

              <p>The Yucatan Peninsula contains over 6,000 cenotes, but only a fraction are accessible to the public. The hidden ones offer an experience far removed from the crowded tourist sites - pristine waters, untouched formations, and a sense of discovery that's increasingly rare in our connected world.</p>

              <h2>Cenote Suytun: The Cathedral of Light</h2>
              <p>One of the most spectacular hidden cenotes is Cenote Suytun, located near Valladolid. This partially covered cenote features a dramatic beam of sunlight that pierces through the opening in the cave ceiling, creating an almost ethereal atmosphere. The cenote's name means "near the stone" in Maya, and it's easy to see why this place was considered sacred.</p>

              <p>What makes Suytun special:</p>
              <ul>
                <li>A natural stone platform in the center perfect for photography</li>
                <li>Dramatic lighting effects throughout the day</li>
                <li>Crystal-clear water with excellent visibility</li>
                <li>Ancient stalactites and stalagmites</li>
                <li>Relatively few visitors compared to famous cenotes</li>
              </ul>

              <h2>Cenote Oxman: The Jungle Oasis</h2>
              <p>Hidden within a traditional hacienda near Valladolid, Cenote Oxman offers a completely different experience. This open-air cenote is surrounded by lush vegetation, with vines cascading down the limestone walls into the turquoise water below.</p>

              <p>The cenote features a wooden platform and rope swing, making it perfect for those who want to combine swimming with a bit of adventure. The water is incredibly refreshing, maintaining a constant temperature of around 24°C (75°F) year-round.</p>

              <h2>The Secret Cenotes of Coba</h2>
              <p>Near the ancient Maya ruins of Coba lie several cenotes that most tourists never discover. These cenotes require a bit more effort to reach - often involving bicycle rides through jungle paths or short hikes - but the reward is swimming in completely pristine waters surrounded by untouched nature.</p>

              <p>Local guides from Coba village can lead you to these hidden gems, sharing stories about their cultural significance and the role they played in ancient Maya civilization. Many of these cenotes are still used by local communities for ceremonies and traditional practices.</p>

              <h2>Responsible Cenote Exploration</h2>
              <p>When visiting hidden cenotes, it's crucial to practice responsible tourism:</p>
              <ul>
                <li>Never use sunscreen or chemicals before swimming</li>
                <li>Don't touch or damage stalactites and stalagmites</li>
                <li>Respect local communities and their traditions</li>
                <li>Take only photos, leave only footprints</li>
                <li>Support local guides and communities</li>
              </ul>

              <p>These hidden cenotes represent some of the last untouched natural wonders of the Yucatan. By visiting responsibly and supporting local communities, we can help ensure these magical places remain pristine for future generations to discover and enjoy.</p>
            `,
            category: "Natural Wonders",
            location: "Yucatan",
            country: "Mexico",
            read_time: 6,
            views: 8200,
            created_at: "2024-01-20T14:30:00Z",
            featured_image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop",
            seo_keywords: "hidden cenotes Yucatan, secret cenotes Mexico, off-the-beaten-path Yucatan, pristine cenotes",
            meta_description: "Discover the hidden cenotes of the Yucatan Peninsula - pristine natural pools known only to locals, away from the tourist crowds."
          },
          '3': {
            id: 3,
            title: "Tokyo's Secret Rooftop Gardens",
            excerpt: "High above the bustling streets of Tokyo, hidden gardens offer tranquil escapes from urban chaos. A guide to the city's best-kept green secrets.",
            content: `
              <p>Tokyo is known for its towering skyscrapers, neon lights, and bustling streets, but hidden high above the urban chaos lies a secret world of rooftop gardens and green spaces that most visitors never discover. These elevated oases offer a completely different perspective on Japan's capital city.</p>

              <h2>The Hidden Garden Culture of Tokyo</h2>
              <p>Japan has a long tradition of creating beautiful gardens in small spaces, and this philosophy extends vertically in modern Tokyo. From traditional Japanese gardens perched atop department stores to modern eco-friendly installations on office buildings, Tokyo's rooftop gardens represent a unique blend of ancient aesthetics and contemporary urban planning.</p>

              <p>Many of these gardens are hidden in plain sight - accessible to the public but known only to locals and urban explorers willing to take an elevator to the top floor and look for that unmarked door leading to the roof.</p>

              <h2>Ginza Honey Bee Garden</h2>
              <p>One of Tokyo's most surprising rooftop gardens sits atop a building in the heart of Ginza, one of the city's most expensive shopping districts. The Ginza Honey Bee Garden is a working urban farm that produces honey right in the middle of the metropolis.</p>

              <p>This rooftop oasis features:</p>
              <ul>
                <li>Active beehives producing local Tokyo honey</li>
                <li>Seasonal vegetables and herbs</li>
                <li>Educational programs about urban farming</li>
                <li>Stunning views of the Tokyo skyline</li>
                <li>A small café serving dishes made with rooftop-grown ingredients</li>
              </ul>

              <h2>The Secret Gardens of Shibuya Sky</h2>
              <p>While Shibuya Sky's main observation deck attracts crowds, few visitors know about the hidden garden spaces tucked away on different levels of the building. These smaller terraces offer intimate spaces with carefully curated plantings that change with the seasons.</p>

              <p>The gardens feature traditional Japanese design elements like stone lanterns, bamboo fountains, and carefully pruned trees, creating a zen-like atmosphere high above one of the world's busiest intersections.</p>

              <h2>Roppongi Hills Mori Garden</h2>
              <p>Hidden within the Roppongi Hills complex is a traditional Japanese garden that most visitors overlook in their rush to reach the observation deck. This rooftop garden features a traditional tea house, koi pond, and meticulously maintained landscape that provides a stark contrast to the modern architecture surrounding it.</p>

              <p>The garden is designed to be beautiful in every season:</p>
              <ul>
                <li>Spring: Cherry blossoms and azaleas</li>
                <li>Summer: Lush green foliage and water features</li>
                <li>Autumn: Spectacular fall colors</li>
                <li>Winter: Snow-covered landscapes and evergreen beauty</li>
              </ul>

              <h2>Department Store Secret Gardens</h2>
              <p>Many of Tokyo's major department stores hide beautiful rooftop gardens that serve as peaceful retreats for shoppers. These gardens often feature seasonal displays, small shrines, and sometimes even small amusement areas for children.</p>

              <p>Some of the best include:</p>
              <ul>
                <li>Takashimaya Times Square rooftop garden</li>
                <li>Isetan Shinjuku's seasonal garden displays</li>
                <li>Daimaru Tokyo's traditional Japanese garden</li>
                <li>Mitsukoshi Ginza's rooftop shrine and garden</li>
              </ul>

              <h2>Finding Tokyo's Hidden Gardens</h2>
              <p>The key to discovering Tokyo's secret rooftop gardens is to always look up and be curious. Many buildings have public access to their rooftops, but the entrances are often unmarked or hidden. Look for elevators that go to floors above the main retail or office spaces, and don't be afraid to explore.</p>

              <p>The best times to visit these gardens are early morning or late afternoon when the light is soft and the crowds are thinner. Many gardens are particularly beautiful during cherry blossom season in spring and the autumn foliage season.</p>

              <p>These hidden green spaces represent Tokyo's commitment to maintaining harmony between urban development and nature, offering residents and visitors alike a chance to find peace and beauty high above the bustling city streets.</p>
            `,
            category: "Urban Exploration",
            location: "Tokyo",
            country: "Japan",
            read_time: 5,
            views: 15700,
            created_at: "2024-01-25T09:15:00Z",
            featured_image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop",
            seo_keywords: "Tokyo rooftop gardens, hidden gardens Tokyo, secret green spaces Tokyo, urban exploration Tokyo",
            meta_description: "Discover Tokyo's secret rooftop gardens - hidden green oases high above the bustling city streets, known only to locals and urban explorers."
          }
        }

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500))
        
        const articleData = mockArticles[id]
        if (!articleData) {
          throw new Error('Article not found')
        }
        
        setArticle(articleData)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchArticle()
    }
  }, [id])

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.excerpt,
        url: window.location.href
      })
    } else {
      // Fallback to copying URL
      navigator.clipboard.writeText(window.location.href)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
            <div className="h-64 bg-gray-200 rounded mb-8"></div>
            <div className="space-y-4">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded w-4/6"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Article Not Found</h1>
          <p className="text-gray-600 mb-8">{error}</p>
          <Link to="/">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  if (!article) return null

  return (
    <div className="min-h-screen bg-white">
      {/* Article Header */}
      <div className="bg-gradient-to-r from-slate-900 to-emerald-900 text-white">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="mb-6">
            <Link to="/" className="inline-flex items-center text-emerald-300 hover:text-white mb-4 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
            <Badge variant="secondary" className="bg-emerald-600 text-white mb-4">
              {article.category}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              {article.title}
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              {article.excerpt}
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{article.location}, {article.country}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{article.read_time} min read</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <span>{article.views.toLocaleString()} views</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{new Date(article.created_at).toLocaleDateString()}</span>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleShare}
              className="text-white border-white hover:bg-white hover:text-gray-900"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Featured Image */}
            {article.featured_image && (
              <div className="mb-8">
                <img 
                  src={article.featured_image} 
                  alt={article.title}
                  className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
                />
              </div>
            )}

            {/* Article Content */}
            <div className="prose prose-lg max-w-none">
              <div 
                dangerouslySetInnerHTML={{ __html: article.content }}
                className="article-content"
              />
            </div>

            {/* In-Article Ad */}
            <div className="my-12">
              <InArticleAd />
            </div>

            {/* Affiliate Showcase */}
            <div className="my-12">
              <AffiliateShowcase 
                location={article.location}
                category={article.category}
              />
            </div>

            {/* Article Footer */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="flex flex-wrap gap-2 mb-6">
                {article.seo_keywords && article.seo_keywords.split(',').map((keyword, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {keyword.trim()}
                  </Badge>
                ))}
              </div>
              
              <AffiliateDisclosure />
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-8">
              {/* Sidebar Ad */}
              <div className="hidden lg:block">
                <SidebarAd />
              </div>

              {/* Quick Info Card */}
              <Card className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Quick Info</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Location:</span>
                    <span className="font-medium">{article.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Country:</span>
                    <span className="font-medium">{article.country}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Category:</span>
                    <span className="font-medium">{article.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Read Time:</span>
                    <span className="font-medium">{article.read_time} minutes</span>
                  </div>
                </div>
              </Card>

              {/* Related Articles */}
              <Card className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Related Articles</h3>
                <div className="space-y-4">
                  <Link to="/article/2" className="block hover:bg-gray-50 p-2 rounded transition-colors">
                    <h4 className="font-medium text-sm text-gray-900 mb-1">Hidden Cenotes of Yucatan</h4>
                    <p className="text-xs text-gray-600">Natural Wonders • 6 min read</p>
                  </Link>
                  <Link to="/article/3" className="block hover:bg-gray-50 p-2 rounded transition-colors">
                    <h4 className="font-medium text-sm text-gray-900 mb-1">Tokyo's Secret Rooftop Gardens</h4>
                    <p className="text-xs text-gray-600">Urban Exploration • 5 min read</p>
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  )
}

export default ArticlePage

