import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Castle, 
  Mountain, 
  Building, 
  Users, 
  Ghost, 
  UtensilsCrossed,
  ArrowRight 
} from 'lucide-react'

const CategoryGrid = () => {
  const categories = [
    {
      id: 'historical-oddities',
      title: 'Historical Oddities',
      description: 'Discover forgotten ruins, mysterious monuments, and peculiar historical sites that tell untold stories.',
      icon: Castle,
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-700',
      count: '120+ destinations'
    },
    {
      id: 'natural-wonders',
      title: 'Natural Wonders',
      description: 'Explore hidden waterfalls, secret caves, and breathtaking landscapes off the tourist trail.',
      icon: Mountain,
      color: 'from-emerald-500 to-green-600',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-700',
      count: '200+ locations'
    },
    {
      id: 'urban-exploration',
      title: 'Urban Exploration',
      description: 'Navigate through hidden tunnels, rooftop gardens, and secret urban spaces in major cities.',
      icon: Building,
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700',
      count: '85+ spots'
    },
    {
      id: 'cultural-traditions',
      title: 'Cultural Traditions',
      description: 'Experience authentic festivals, traditional crafts, and local customs preserved by communities.',
      icon: Users,
      color: 'from-purple-500 to-pink-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700',
      count: '150+ traditions'
    },
    {
      id: 'abandoned-places',
      title: 'Abandoned Places',
      description: 'Step into ghost towns, derelict buildings, and forgotten structures with fascinating histories.',
      icon: Ghost,
      color: 'from-gray-500 to-slate-600',
      bgColor: 'bg-gray-50',
      textColor: 'text-gray-700',
      count: '90+ places'
    },
    {
      id: 'local-food-bars',
      title: 'Local Food & Bars',
      description: 'Find hidden gems, family-run eateries, and authentic local flavors away from tourist traps.',
      icon: UtensilsCrossed,
      color: 'from-red-500 to-rose-600',
      bgColor: 'bg-red-50',
      textColor: 'text-red-700',
      count: '300+ venues'
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Explore by Category
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose your adventure from our carefully curated categories of hidden destinations and unique experiences.
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => {
            const IconComponent = category.icon
            return (
              <Card 
                key={category.id} 
                className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border-0 overflow-hidden"
              >
                <CardContent className="p-0">
                  {/* Icon Header */}
                  <div className={`${category.bgColor} p-6 relative overflow-hidden`}>
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                    <div className="relative flex items-center justify-between">
                      <div className={`p-3 rounded-full bg-white shadow-lg`}>
                        <IconComponent className={`h-8 w-8 ${category.textColor}`} />
                      </div>
                      <div className="text-right">
                        <div className={`text-sm font-semibold ${category.textColor}`}>
                          {category.count}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors duration-200">
                      {category.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {category.description}
                    </p>
                    
                    <Button 
                      variant="ghost" 
                      className="group/btn p-0 h-auto font-semibold text-emerald-600 hover:text-emerald-700"
                    >
                      Explore {category.title}
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <Button 
            size="lg"
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 text-lg font-semibold"
          >
            View All Destinations
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}

export default CategoryGrid

