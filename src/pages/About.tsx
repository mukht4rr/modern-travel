import React from 'react';
import { Users, Target, Eye, Heart, Award, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();

  const stats = [
    { icon: Globe, label: 'Countries', value: '50+' },
    { icon: Users, label: 'Happy Travelers', value: '10,000+' },
    { icon: Award, label: 'Awards Won', value: '25+' },
    { icon: Heart, label: 'Years Experience', value: '5+' }
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Travel enthusiast with 15+ years in the industry'
    },
    {
      name: 'Michael Chen',
      role: 'Head of Operations',
      image: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Expert in travel logistics and customer experience'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Travel Specialist',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Specialist in luxury and adventure travel planning'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-sky-500 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t('about.title')}
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              {t('about.subtitle')}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <stat.icon className="h-8 w-8 text-sky-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="flex items-center mb-4">
              <Target className="h-8 w-8 text-sky-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">{t('about.mission')}</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              To make travel accessible, enjoyable, and memorable for everyone by providing 
              exceptional service, competitive prices, and personalized experiences that 
              create lasting memories.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="flex items-center mb-4">
              <Eye className="h-8 w-8 text-sky-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">{t('about.vision')}</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              To become the world's most trusted travel platform, connecting people with 
              amazing destinations while promoting sustainable and responsible tourism 
              practices globally.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="flex items-center mb-4">
              <Heart className="h-8 w-8 text-sky-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">{t('about.values')}</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Excellence in service, integrity in all dealings, innovation in technology, 
              sustainability in travel practices, and genuine care for our customers' 
              travel dreams and experiences.
            </p>
          </div>
        </div>

        {/* Our Story */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Story</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Founded in 2020, TravelBook began as a small startup with a big dream: to revolutionize 
              the way people plan and book their travels. What started as a simple idea to make travel 
              booking more accessible has grown into a comprehensive platform serving thousands of 
              travelers worldwide.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Our journey has been marked by continuous innovation, strategic partnerships with leading 
              travel providers, and an unwavering commitment to customer satisfaction. We've helped 
              families create unforgettable memories, enabled solo adventurers to explore new horizons, 
              and assisted business travelers in making their journeys more efficient.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Today, we're proud to offer access to over 200 destinations worldwide, with a team of 
              dedicated travel experts who are passionate about helping you discover the world. Our 
              platform combines cutting-edge technology with personalized service to ensure every 
              trip is perfectly tailored to your needs.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The passionate individuals behind your perfect travel experiences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {team.map((member, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-sm text-center hover:shadow-md transition-shadow">
              <img
                src={member.image}
                alt={member.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
              <p className="text-sky-600 font-medium mb-3">{member.role}</p>
              <p className="text-gray-600 text-sm">{member.description}</p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-sky-500 to-cyan-600 rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-6 opacity-90">
            Join thousands of satisfied travelers who trust TravelBook for their adventures
          </p>
          <button className="bg-white text-sky-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Start Planning Today
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;