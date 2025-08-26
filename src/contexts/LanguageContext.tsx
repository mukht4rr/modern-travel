import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const languages: Language[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'sw', name: 'Kiswahili', flag: '🇹🇿' }
];

const translations: Record<string, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.search': 'Search',
    'nav.gallery': 'Gallery',
    'nav.recommendations': 'Recommendations',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.payment': 'Payment Methods',
    
    // Hero
    'hero.title': 'Your Next Adventure',
    'hero.subtitle': 'Awaits',
    'hero.description': 'Discover amazing destinations, book flights, hotels, and tours with ease. Your perfect trip is just a few clicks away.',
    'hero.destinations': '200+ Destinations',
    'hero.flights': '✈️ Flights & Hotels',
    'hero.tours': '🌟 Curated Tours',
    
    // Search
    'search.destination': 'Destination',
    'search.checkin': 'Check In',
    'search.checkout': 'Check Out',
    'search.guests': 'Guests',
    'search.search': 'Search',
    'search.placeholder': 'Where do you want to go?',
    
    // Common
    'common.bookNow': 'Book Now',
    'common.loading': 'Loading...',
    'common.submit': 'Submit',
    'common.cancel': 'Cancel',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.total': 'Total',
    
    // Contact
    'contact.title': 'Contact Us',
    'contact.subtitle': 'Get in touch with our travel experts',
    'contact.name': 'Full Name',
    'contact.email': 'Email Address',
    'contact.subject': 'Subject',
    'contact.message': 'Message',
    'contact.send': 'Send Message',
    'contact.info': 'Contact Information',
    'contact.developer': 'Designed and developed by mukhtar mohammed saleh',
    
    // About
    'about.title': 'About TravelBook',
    'about.subtitle': 'Your trusted travel companion since 2020',
    'about.mission': 'Our Mission',
    'about.vision': 'Our Vision',
    'about.values': 'Our Values',
    
    // Gallery
    'gallery.title': 'Travel Gallery',
    'gallery.subtitle': 'Explore breathtaking destinations around the world',
    
    // Recommendations
    'recommendations.title': 'Travel Recommendations',
    'recommendations.subtitle': 'Handpicked destinations by our travel experts',
    
    // Payment
    'payment.title': 'Payment Methods',
    'payment.subtitle': 'Secure and convenient payment options',
  },
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.search': 'Buscar',
    'nav.gallery': 'Galería',
    'nav.recommendations': 'Recomendaciones',
    'nav.about': 'Acerca de',
    'nav.contact': 'Contacto',
    'nav.payment': 'Métodos de Pago',
    
    // Hero
    'hero.title': 'Tu Próxima Aventura',
    'hero.subtitle': 'Te Espera',
    'hero.description': 'Descubre destinos increíbles, reserva vuelos, hoteles y tours con facilidad. Tu viaje perfecto está a solo unos clics.',
    'hero.destinations': '200+ Destinos',
    'hero.flights': '✈️ Vuelos y Hoteles',
    'hero.tours': '🌟 Tours Seleccionados',
    
    // Search
    'search.destination': 'Destino',
    'search.checkin': 'Entrada',
    'search.checkout': 'Salida',
    'search.guests': 'Huéspedes',
    'search.search': 'Buscar',
    'search.placeholder': '¿A dónde quieres ir?',
    
    // Common
    'common.bookNow': 'Reservar Ahora',
    'common.loading': 'Cargando...',
    'common.submit': 'Enviar',
    'common.cancel': 'Cancelar',
    'common.back': 'Atrás',
    'common.next': 'Siguiente',
    'common.total': 'Total',
    
    // Contact
    'contact.title': 'Contáctanos',
    'contact.subtitle': 'Ponte en contacto con nuestros expertos en viajes',
    'contact.name': 'Nombre Completo',
    'contact.email': 'Correo Electrónico',
    'contact.subject': 'Asunto',
    'contact.message': 'Mensaje',
    'contact.send': 'Enviar Mensaje',
    'contact.info': 'Información de Contacto',
    'contact.developer': 'Diseñado y desarrollado por mukhtar mohammed saleh',
    
    // About
    'about.title': 'Acerca de TravelBook',
    'about.subtitle': 'Tu compañero de viaje de confianza desde 2020',
    'about.mission': 'Nuestra Misión',
    'about.vision': 'Nuestra Visión',
    'about.values': 'Nuestros Valores',
    
    // Gallery
    'gallery.title': 'Galería de Viajes',
    'gallery.subtitle': 'Explora destinos impresionantes alrededor del mundo',
    
    // Recommendations
    'recommendations.title': 'Recomendaciones de Viaje',
    'recommendations.subtitle': 'Destinos seleccionados por nuestros expertos en viajes',
    
    // Payment
    'payment.title': 'Métodos de Pago',
    'payment.subtitle': 'Opciones de pago seguras y convenientes',
  },
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.search': 'Rechercher',
    'nav.gallery': 'Galerie',
    'nav.recommendations': 'Recommandations',
    'nav.about': 'À propos',
    'nav.contact': 'Contact',
    'nav.payment': 'Méthodes de Paiement',
    
    // Hero
    'hero.title': 'Votre Prochaine Aventure',
    'hero.subtitle': 'Vous Attend',
    'hero.description': 'Découvrez des destinations incroyables, réservez des vols, hôtels et circuits facilement. Votre voyage parfait n\'est qu\'à quelques clics.',
    'hero.destinations': '200+ Destinations',
    'hero.flights': '✈️ Vols et Hôtels',
    'hero.tours': '🌟 Circuits Sélectionnés',
    
    // Search
    'search.destination': 'Destination',
    'search.checkin': 'Arrivée',
    'search.checkout': 'Départ',
    'search.guests': 'Invités',
    'search.search': 'Rechercher',
    'search.placeholder': 'Où voulez-vous aller?',
    
    // Common
    'common.bookNow': 'Réserver Maintenant',
    'common.loading': 'Chargement...',
    'common.submit': 'Soumettre',
    'common.cancel': 'Annuler',
    'common.back': 'Retour',
    'common.next': 'Suivant',
    'common.total': 'Total',
    
    // Contact
    'contact.title': 'Contactez-nous',
    'contact.subtitle': 'Contactez nos experts en voyage',
    'contact.name': 'Nom Complet',
    'contact.email': 'Adresse Email',
    'contact.subject': 'Sujet',
    'contact.message': 'Message',
    'contact.send': 'Envoyer le Message',
    'contact.info': 'Informations de Contact',
    'contact.developer': 'Conçu et développé par mukhtar mohammed saleh',
    
    // About
    'about.title': 'À propos de TravelBook',
    'about.subtitle': 'Votre compagnon de voyage de confiance depuis 2020',
    'about.mission': 'Notre Mission',
    'about.vision': 'Notre Vision',
    'about.values': 'Nos Valeurs',
    
    // Gallery
    'gallery.title': 'Galerie de Voyage',
    'gallery.subtitle': 'Explorez des destinations à couper le souffle dans le monde entier',
    
    // Recommendations
    'recommendations.title': 'Recommandations de Voyage',
    'recommendations.subtitle': 'Destinations sélectionnées par nos experts en voyage',
    
    // Payment
    'payment.title': 'Méthodes de Paiement',
    'payment.subtitle': 'Options de paiement sécurisées et pratiques',
  },
  de: {
    // Navigation
    'nav.home': 'Startseite',
    'nav.search': 'Suchen',
    'nav.gallery': 'Galerie',
    'nav.recommendations': 'Empfehlungen',
    'nav.about': 'Über uns',
    'nav.contact': 'Kontakt',
    'nav.payment': 'Zahlungsmethoden',
    
    // Hero
    'hero.title': 'Ihr Nächstes Abenteuer',
    'hero.subtitle': 'Wartet',
    'hero.description': 'Entdecken Sie erstaunliche Reiseziele, buchen Sie Flüge, Hotels und Touren mit Leichtigkeit. Ihre perfekte Reise ist nur wenige Klicks entfernt.',
    'hero.destinations': '200+ Reiseziele',
    'hero.flights': '✈️ Flüge & Hotels',
    'hero.tours': '🌟 Kuratierte Touren',
    
    // Search
    'search.destination': 'Reiseziel',
    'search.checkin': 'Anreise',
    'search.checkout': 'Abreise',
    'search.guests': 'Gäste',
    'search.search': 'Suchen',
    'search.placeholder': 'Wohin möchten Sie reisen?',
    
    // Common
    'common.bookNow': 'Jetzt Buchen',
    'common.loading': 'Laden...',
    'common.submit': 'Senden',
    'common.cancel': 'Abbrechen',
    'common.back': 'Zurück',
    'common.next': 'Weiter',
    'common.total': 'Gesamt',
    
    // Contact
    'contact.title': 'Kontaktieren Sie uns',
    'contact.subtitle': 'Kontaktieren Sie unsere Reiseexperten',
    'contact.name': 'Vollständiger Name',
    'contact.email': 'E-Mail-Adresse',
    'contact.subject': 'Betreff',
    'contact.message': 'Nachricht',
    'contact.send': 'Nachricht Senden',
    'contact.info': 'Kontaktinformationen',
    'contact.developer': 'Entworfen und entwickelt von mukhtar mohammed saleh',
    
    // About
    'about.title': 'Über TravelBook',
    'about.subtitle': 'Ihr vertrauensvoller Reisebegleiter seit 2020',
    'about.mission': 'Unsere Mission',
    'about.vision': 'Unsere Vision',
    'about.values': 'Unsere Werte',
    
    // Gallery
    'gallery.title': 'Reisegalerie',
    'gallery.subtitle': 'Erkunden Sie atemberaubende Reiseziele auf der ganzen Welt',
    
    // Recommendations
    'recommendations.title': 'Reiseempfehlungen',
    'recommendations.subtitle': 'Handverlesene Reiseziele von unseren Reiseexperten',
    
    // Payment
    'payment.title': 'Zahlungsmethoden',
    'payment.subtitle': 'Sichere und bequeme Zahlungsoptionen',
  },
  sw: {
    // Navigation
    'nav.home': 'Nyumbani',
    'nav.search': 'Tafuta',
    'nav.gallery': 'Picha',
    'nav.recommendations': 'Mapendekezo',
    'nav.about': 'Kuhusu',
    'nav.contact': 'Mawasiliano',
    'nav.payment': 'Njia za Malipo',
    
    // Hero
    'hero.title': 'Safari Yako Ijayo',
    'hero.subtitle': 'Inakungoja',
    'hero.description': 'Gundua maeneo ya kushangaza, book ndege, hoteli na ziara kwa urahisi. Safari yako kamili ni hatua chache tu.',
    'hero.destinations': 'Maeneo 200+',
    'hero.flights': '✈️ Ndege na Hoteli',
    'hero.tours': '🌟 Ziara Maalum',
    
    // Search
    'search.destination': 'Mahali',
    'search.checkin': 'Kuingia',
    'search.checkout': 'Kutoka',
    'search.guests': 'Wageni',
    'search.search': 'Tafuta',
    'search.placeholder': 'Unataka kwenda wapi?',
    
    // Common
    'common.bookNow': 'Book Sasa',
    'common.loading': 'Inapakia...',
    'common.submit': 'Tuma',
    'common.cancel': 'Ghairi',
    'common.back': 'Rudi',
    'common.next': 'Ifuatayo',
    'common.total': 'Jumla',
    
    // Contact
    'contact.title': 'Wasiliana Nasi',
    'contact.subtitle': 'Wasiliana na wataalamu wetu wa usafiri',
    'contact.name': 'Jina Kamili',
    'contact.email': 'Barua Pepe',
    'contact.subject': 'Mada',
    'contact.message': 'Ujumbe',
    'contact.send': 'Tuma Ujumbe',
    'contact.info': 'Maelezo ya Mawasiliano',
    'contact.developer': 'Imebuniwa na kutengenezwa na mukhtar mohammed saleh',
    
    // About
    'about.title': 'Kuhusu TravelBook',
    'about.subtitle': 'Mwenzi wako wa kuaminika wa usafiri tangu 2020',
    'about.mission': 'Dhamira Yetu',
    'about.vision': 'Maono Yetu',
    'about.values': 'Maadili Yetu',
    
    // Gallery
    'gallery.title': 'Picha za Usafiri',
    'gallery.subtitle': 'Chunguza maeneo ya kushangaza duniani kote',
    
    // Recommendations
    'recommendations.title': 'Mapendekezo ya Usafiri',
    'recommendations.subtitle': 'Maeneo yaliyochaguliwa na wataalamu wetu wa usafiri',
    
    // Payment
    'payment.title': 'Njia za Malipo',
    'payment.subtitle': 'Chaguo za malipo salama na rahisi',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(languages[0]);

  const setLanguage = (language: Language) => {
    setCurrentLanguage(language);
  };

  const t = (key: string): string => {
    return translations[currentLanguage.code]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export { languages };