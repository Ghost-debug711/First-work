export const categories = ['Portraits', 'Families', 'Graduations', 'Couples', 'Brands'] as const;
export type Category = typeof categories[number];

export interface Work {
  id: string;
  title: string;
  category: Category;
  asset: string;
  alt: string;
  description: string;
  credit: string;
  featured: boolean;
}

export interface Video {
  id: string;
  title: string;
  asset: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  category: Category;
  description: string;
  included: string;
  from: number | null;
  currency: 'NGN' | 'USD' | 'GBP' | 'EUR';
}

export interface Review {
  id: string;
  name: string;
  quote: string;
  category: Category;
}

export interface Content {
  about: string;
  work: Work[];
  videos: Video[];
  services: Service[];
  reviews: Review[];
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  service: string;
  date: string;
  location: string;
  message: string;
  receivedAt: string;
}
