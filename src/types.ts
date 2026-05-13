export interface ArtForm {
  id: string;
  name: string;
  description: string;
  history: string;
  videoUrl: string;
  imageUrl: string;
  category: 'Craft' | 'Performance';
}

export interface Artisan {
  id: string;
  name: string;
  artFormId: string;
  location: {
    lat: number;
    lng: number;
    address: string;
    district: string;
  };
  bio: string;
  phone: string;
  imageUrl: string;
  products: Product[];
  isWorkshop: boolean;
}

export interface Product {
  id: string;
  name: string;
  price: string;
  imageUrl: string;
}

export interface CulturalEvent {
  id: string;
  title: string;
  artFormId: string;
  date: string;
  time: string;
  locationName: string;
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  organizer: string;
}

export interface WorkshopSignup {
  id: string;
  fullName: string;
  phone: string;
  artFormId: string;
  preferredDate: string;
  message: string;
  userId?: string;
  createdAt: any;
}
