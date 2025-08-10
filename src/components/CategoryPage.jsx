import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { MapPin, Clock, Eye, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import Footer from './Footer'

const CategoryPage = () => {
  const { category } = useParams()
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCategoryArticles = async () => {
      try {
        // Mock data for category articles
        const mockArticles = {
          'historical-oddities': [
            {
              id: 1,
              title: "The Forgotten Underground City of Derinkuyu",
              excerpt: "Beneath the rolling hills of Cappadocia lies a massive underground city that once housed 20,000 people.",
              location: "Cappadocia, Turkey",
              readTime: "8 min read",
              views: "12.5K",
              image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop"
            },
            {
              id: 7,
              title: "The Secret Tunnels of Edinburgh",
              excerpt: "Beneath Scotland's capital lies a network of forgotten tunnels and chambers with dark histories.",
              location: "Edinburgh, Scotland",
              readTime: "6 min read",
              views: "9.2K",
              image: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?w=800&h=600&fit=crop"
            }
          ],
          'natural-wonders': [
            {
              id: 2,
              title: "Hidden Cenotes of the Yucatan Peninsula",
              excerpt: "Beyond the famous tourist spots lie pristine cenotes known only to locals.",
              location: "Yucatan, Mexico",
              readTime: "6 min read",
              views: "8.2K",
              image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop"
            }
          ],
          'urban-exploration': [
            {
              id: 3,
              title: "Tokyo's Secret Rooftop Gardens",
              excerpt: "High above the bustling streets of Tokyo, hidden gardens offer tranquil escapes from urban chaos.",
              location: "Tokyo, Japan",
              readTime: "5 min read",
              views: "15.7K",
              image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop"
            }
          ]
        }

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500))
        
        const categoryKey = category.toLowerCase().replace(/\s+/g, '-')
        const categoryArticles = mockArticles[categoryKey] || []
        setArticles(categoryArticles)
      } catch (err) {
        console.error('Error fetching category articles:', err)
      } finally {
        setLoading(false)
      }
    }

    if (category) {
      fetchCategoryArticles()
    }
  }, [category])

  const getCategoryInfo = (categorySlug) => {
    const categoryMap = {
      'historical-oddities': {
        title: 'Historical Oddities',
        description: 'Discover forgotten ruins, mysterious monuments, and peculiar historical sites that tell untold stories.',
        color: 'bg-amber-100 text-amber-800'
      },
      'natural-wonders': {
        title: 'Natural Wonders',
        description: 'Explore hidden waterfalls, secret caves, and breathtaking landscapes off the tourist trail.',
        color: 'bg-emerald-100 text-emerald-800'
      },
      'urban-exploration': {
        title: 'Urban Exploration',
        description: 'Navigate through hidden tunnels, rooftop gardens, and secret urban spaces in major cities.',
        color: 'bg-blue-100 text-blue-800'
      },
      'cultural-traditions': {
        title: 'Cultural Traditions',
        description: 'Experience authentic festivals, traditional crafts, and local customs preserved by communities.',
        color: 'bg-purple-100 text-purple-800'
      },
      'abandoned-places': {
        title: 'Abandoned Places',
        description: 'Step into ghost towns, derelict buildings, and forgotten structures with fascinating histories.',
        color: 'bg-gray-100 text-gray-800'
      },
      'local-food-bars': {
        title: 'Local Food & Bars',
        description: 'Find hidden gems, family-run eateries, and authentic local flavors away from tourist traps.',
        color: 'bg-red-100 text-red-800'
      }
    }
    return categoryMap[categorySlug] || { title: 'Category', description: '', color: 'bg-gray-100 text-gray-800' }
  }

  const categoryInfo = getCategoryInfo(category)

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-gray-200 rounded-lg h-64"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Category Header */}
      <div className="bg-gradient-to-r from-slate-900 to-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <Link to="/" className="inline-flex items-center text-emerald-300 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          
          <div className="mb-6">
            <Badge className={`${categoryInfo.color} mb-4`}>
              {categoryInfo.title}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              {categoryInfo.title}
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed max-w-3xl">
              {categoryInfo.description}
            </p>
          </div>
          
          <div className="text-sm text-gray-300">
            {articles.length} {articles.length === 1 ? 'article' : 'articles'} found
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {articles.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No Articles Found</h2>
            <p className="text-gray-600 mb-8">We're working on adding more content to this category.</p>
            <Link to="/">
              <Button>Explore Other Categories</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <Link key={article.id} to={`/article/${article.id}`}>
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
                  <div className="relative">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-emerald-600 transition-colors">
                      {article.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {article.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{article.location}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{article.readTime}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          <span>{article.views}</span>
                        </div>
                      </div>
                    </div>
                    
                    <Button variant="outline" className="mt-4 w-full hover:bg-emerald-50 hover:border-emerald-300">
                      Read Article
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  )
}

export default CategoryPage

