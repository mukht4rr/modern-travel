import React from 'react';
import { MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative bg-gradient-to-br from-sky-400 via-sky-500 to-cyan-600 text-white">
      <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            {t('hero.title')}
            <span className="block text-cyan-200">{t('hero.subtitle')}</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed opacity-90">
            {t('hero.description')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="flex items-center space-x-2 text-cyan-200">
              <MapPin className="h-5 w-5" />
              <span className="text-lg">{t('hero.destinations')}</span>
            </div>
            <div className="hidden sm:block w-1 h-6 bg-cyan-300"></div>
            <div className="flex items-center space-x-2 text-cyan-200">
              <span className="text-lg">{t('hero.flights')}</span>
            </div>
            <div className="hidden sm:block w-1 h-6 bg-cyan-300"></div>
            <div className="flex items-center space-x-2 text-cyan-200">
              <span className="text-lg">{t('hero.tours')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;