import { Link } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, MapPin, Eye, ArrowRight } from 'lucide-react'

const FeaturedArticles = () => {
  const articles = [
    {
      id: 1,
      title: "The Forgotten Underground City of Derinkuyu",
      excerpt: "Beneath the rolling hills of Cappadocia lies a massive underground city that once housed 20,000 people. Discover the secrets of this ancient marvel.",
      category: "Historical Oddities",
      location: "Cappadocia, Turkey",
      readTime: "8 min read",
      views: "12.5K",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      featured: true
    },
    {
      id: 2,
      title: "Hidden Cenotes of the Yucatan Peninsula",
      excerpt: "Beyond the famous tourist spots lie pristine cenotes known only to locals. Crystal-clear waters and stunning limestone formations await.",
      category: "Natural Wonders",
      location: "Yucatan, Mexico",
      readTime: "6 min read",
      views: "8.2K",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop"
    },
    {
      id: 3,
      title: "Tokyo's Secret Rooftop Gardens",
      excerpt: "High above the bustling streets of Tokyo, hidden gardens offer tranquil escapes from urban chaos. A guide to the city's best-kept green secrets.",
      category: "Urban Exploration",
      location: "Tokyo, Japan",
      readTime: "5 min read",
      views: "15.7K",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop"
    },
    {
      id: 4,
      title: "The Last Mask Makers of Venice",
      excerpt: "In a small workshop tucked away from tourist crowds, master artisans continue a 900-year-old tradition of creating authentic Venetian masks.",
      category: "Cultural Traditions",
      location: "Venice, Italy",
      readTime: "7 min read",
      views: "9.8K",
      image: "https://images.unsplash.com/photo-1516906080664-5639d7d6b5c5?w=800&h=600&fit=crop"
    },
    {
      id: 5,
      title: "Abandoned Soviet Space Program Facilities",
      excerpt: "Explore the haunting remains of the Soviet space program, where dreams of reaching the stars were left to decay in the Kazakh steppe.",
      category: "Abandoned Places",
      location: "Kazakhstan",
      readTime: "10 min read",
      views: "18.3K",
      image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=800&h=600&fit=crop"
    },
    {
      id: 6,
      title: "Hidden Speakeasies of Buenos Aires",
      excerpt: "Behind unmarked doors and secret passwords, Buenos Aires hides some of the world's most exclusive bars. Your guide to the city's underground scene.",
      category: "Local Food & Bars",
      location: "Buenos Aires, Argentina",
      readTime: "6 min read",
      views: "11.4K",
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&h=600&fit=crop"
    }
  ]

  const getCategoryColor = (category) => {
    const colors = {
      'Historical Oddities': 'bg-amber-100 text-amber-800',
      'Natural Wonders': 'bg-emerald-100 text-emerald-800',
      'Urban Exploration': 'bg-blue-100 text-blue-800',
      'Cultural Traditions': 'bg-purple-100 text-purple-800',
      'Abandoned Places': 'bg-gray-100 text-gray-800',
      'Local Food & Bars': 'bg-red-100 text-red-800'
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Featured Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dive into our most captivating discoveries from around the world. Each story reveals hidden gems waiting to be explored.
          </p>
        </div>

        {/* Featured Article (Large) */}
        <div className="mb-12">
          <Link to={`/article/${articles[0].id}`}>
            <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <img 
                    src={articles[0].image} 
                    alt={articles[0].title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-1/2 p-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <Badge className={getCategoryColor(articles[0].category)}>
                      {articles[0].category}
                    </Badge>
                    <Badge variant="outline" className="text-emerald-600 border-emerald-600">
                      Featured
                    </Badge>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 hover:text-emerald-600 transition-colors cursor-pointer">
                    {articles[0].title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {articles[0].excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{articles[0].location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{articles[0].readTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="h-4 w-4" />
                        <span>{articles[0].views}</span>
                      </div>
                    </div>
                  </div>
                  
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    Read Full Story
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </Link>
        </div>

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.slice(1).map((article) => (
            <Link key={article.id} to={`/article/${article.id}`}>
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
                <div className="relative">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className={getCategoryColor(article.category)}>
                      {article.category}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 hover:text-emerald-600 transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-3 w-3" />
                      <span>{article.location}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{article.readTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="h-3 w-3" />
                        <span>{article.views}</span>
                      </div>
                    </div>
                  </div>
                  
                  <Button variant="ghost" size="sm" className="p-0 h-auto font-semibold text-emerald-600 hover:text-emerald-700">
                    Read More
                    <ArrowRight className="ml-1 h-3 w-3" />
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg"
            className="border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white px-8 py-3 text-lg font-semibold"
          >
            View All Stories
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}

export default FeaturedArticles

