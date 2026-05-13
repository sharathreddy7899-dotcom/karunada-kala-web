import { ArtForm, Artisan, CulturalEvent } from './types';

export const ART_FORMS: ArtForm[] = [
  {
    id: 'yakshagana',
    name: 'Yakshagana',
    description: 'A traditional theatre form that combines dance, music, dialogue, costume, make-up, and stage techniques with a unique style and form.',
    history: 'Yakshagana originated in the coastal districts and adjacent areas of Karnataka. It is believed to have evolved from pre-classical music and theater.',
    videoUrl: 'https://www.youtube.com/embed/v8xidk7_K7E',
    imageUrl: 'https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?q=80&w=800&auto=format&fit=crop',
    category: 'Performance'
  },
  {
    id: 'kinnala-toys',
    name: 'Kinnala Toys',
    description: 'Traditional wood carvings from Kinnal, famous for its intricate designs and vibrant colors.',
    history: 'The craft dates back to the Vijayanagara Empire. The artisans are known as Chitragars.',
    videoUrl: 'https://www.youtube.com/embed/7X8m-Wn2W5Y',
    imageUrl: 'https://images.unsplash.com/photo-1590073844006-3a44b787fc91?q=80&w=800&auto=format&fit=crop',
    category: 'Craft'
  },
  {
    id: 'bidriware',
    name: 'Bidriware',
    description: 'A unique metal handicraft from Bidar, involving blackening of a zinc and copper alloy and inlaying with pure silver.',
    history: 'Developed in the 14th century during the rule of the Bahamani Sultans.',
    videoUrl: 'https://www.youtube.com/embed/Z0XFv9B_v14',
    imageUrl: 'https://images.unsplash.com/photo-1617850618527-217B7940733c?q=80&w=800&auto=format&fit=crop',
    category: 'Craft'
  }
];

export const ARTISANS: Artisan[] = [
  {
    id: 'artisan-1',
    name: 'Ramesh Chitragar',
    artFormId: 'kinnala-toys',
    location: {
      lat: 15.3421,
      lng: 76.1416,
      address: 'Kinnal Village, Koppal',
      district: 'Koppal'
    },
    bio: 'A 5th generation Kinnala toy maker preserving the heritage of the Vijayanagara Empire.',
    phone: '+919876543210',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop',
    products: [
      { id: 'p1', name: 'Garuda Idol', price: '₹2500', imageUrl: 'https://images.unsplash.com/photo-1590073844006-3a44b787fc91?q=80&w=400&auto=format&fit=crop' }
    ],
    isWorkshop: true
  },
  {
    id: 'artisan-2',
    name: 'Manjunath Bidri',
    artFormId: 'bidriware',
    location: {
      lat: 17.9121,
      lng: 77.5186,
      address: 'Bidar Old Town',
      district: 'Bidar'
    },
    bio: 'Expert Bidriware artisan specialized in silver inlay work.',
    phone: '+919876543211',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
    products: [
      { id: 'p2', name: 'Silver Inlay Vase', price: '₹5000', imageUrl: 'https://images.unsplash.com/photo-1617850618527-217B7940733c?q=80&w=400&auto=format&fit=crop' }
    ],
    isWorkshop: false
  }
];

export const EVENTS: CulturalEvent[] = [
  {
    id: 'event-1',
    title: 'Grand Yakshagana Night',
    artFormId: 'yakshagana',
    date: '2026-06-15',
    time: '19:00',
    locationName: 'Town Hall, Mangaluru',
    address: 'Hampankatta, Mangaluru, Karnataka',
    coordinates: { lat: 12.8706, lng: 74.8430 },
    organizer: 'Coastal Arts Academy'
  }
];
