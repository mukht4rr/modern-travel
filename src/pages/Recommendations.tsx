import React from 'react';
import { Star, Clock, Users, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import TravelCard from '../components/TravelCard';
import { Destination } from '../types';

const Recommendations: React.FC = () => {
  const { t } = useLanguage();

  const expertPicks: Destination[] = [
    {
      id: 'rec1',
      name: 'Kyoto Temple Tour',
      country: 'Japan',
      image: 'https://images.pexels.com/photos/161401/fushimi-inari-taisha-shrine-kyoto-japan-161401.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 1800,
      rating: 4.9,
      reviews: 1234,
      type: 'tour'
    },
    {
      id: 'rec2',
      name: 'Swiss Alpine Retreat',
      country: 'Switzerland',
      image: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 2500,
      rating: 4.8,
      reviews: 892,
      type: 'hotel'
    },
    {
      id: 'rec3',
      name: 'Northern Lights Adventure',
      country: 'Iceland',
      image: 'https://images.pexels.com/photos/1450340/pexels-photo-1450340.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 2200,
      rating: 4.9,
      reviews: 567,
      type: 'tour'
    }
  ];

  const seasonalRecommendations = [
    {
      season: 'Spring',
      destinations: [
        { name: 'Cherry Blossoms in Japan', image: 'https://images.pexels.com/photos/2070033/pexels-photo-2070033.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Experience the magical sakura season' },
        { name: 'Tulip Fields in Netherlands', image: 'https://images.pexels.com/photos/1379636/pexels-photo-1379636.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Colorful flower fields in bloom' },
        { name: 'Mediterranean Coast', image: 'https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Perfect weather for coastal exploration' }
      ]
    },
    {
      season: 'Summer',
      destinations: [
        { name: 'Greek Islands', image: 'https://images.pexels.com/photos/161815/santorini-oia-greece-water-161815.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Sun, sea, and stunning architecture' },
        { name: 'Norwegian Fjords', image: 'https://images.pexels.com/photos/1450082/pexels-photo-1450082.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Dramatic landscapes and midnight sun' },
        { name: 'Bali Beaches', image: 'https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Tropical paradise and cultural richness' }
      ]
    },
    {
      season: 'Autumn',
      destinations: [
        { name: 'New England Foliage', image: 'https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Spectacular fall colors' },
        { name: 'Moroccan Souks', image: 'https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Perfect weather for desert adventures' },
        { name: 'Indian Golden Triangle', image: 'https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Cultural immersion in comfortable temperatures' }
      ]
    },
    {
      season: 'Winter',
      destinations: [
        { name: 'Swiss Ski Resorts', image: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'World-class skiing and alpine charm' },
        { name: 'Dubai Luxury', image: 'https://images.pexels.com/photos/162031/dubai-tower-arab-khalifa-162031.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Perfect weather for city exploration' },
        { name: 'Southeast Asia', image: 'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Escape winter with tropical warmth' }
      ]
    }
  ];

  const travelTips = [
    {
      icon: Clock,
      title: 'Best Time to Book',
      tip: 'Book flights 6-8 weeks in advance for domestic trips, 2-3 months for international travel.'
    },
    {
      icon: Users,
      title: 'Group Travel',
      tip: 'Groups of 10+ often qualify for special rates and exclusive experiences.'
    },
    {
      icon: MapPin,
      title: 'Off-Season Benefits',
      tip: 'Travel during shoulder seasons for better prices and fewer crowds.'
    },
    {
      icon: Star,
      title: 'Local Experiences',
      tip: 'Book local tours and experiences to immerse yourself in authentic culture.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t('recommendations.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('recommendations.subtitle')}
          </p>
        </div>

        {/* Expert Picks */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Expert Picks</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {expertPicks.map((destination) => (
              <TravelCard key={destination.id} destination={destination} />
            ))}
          </div>
        </section>

        {/* Seasonal Recommendations */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Seasonal Recommendations</h2>
          <div className="space-y-12">
            {seasonalRecommendations.map((season, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-sm">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">{season.season}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {season.destinations.map((dest, destIndex) => (
                    <div key={destIndex} className="group cursor-pointer">
                      <div className="relative overflow-hidden rounded-xl mb-4">
                        <img
                          src={dest.image}
                          alt={dest.name}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300"></div>
                      </div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">{dest.name}</h4>
                      <p className="text-gray-600 text-sm">{dest.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Travel Tips */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Travel Tips from Our Experts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {travelTips.map((tip, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <tip.icon className="h-8 w-8 text-sky-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{tip.title}</h3>
                <p className="text-gray-600 text-sm">{tip.tip}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="bg-gradient-to-r from-sky-500 to-cyan-600 rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Get Personalized Recommendations</h2>
          <p className="text-xl mb-6 opacity-90">
            Subscribe to our newsletter for exclusive travel deals and personalized destination recommendations
          </p>
          <div className="max-w-md mx-auto flex space-x-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-sky-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Recommendations;