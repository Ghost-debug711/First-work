export interface Memory {
  id: string;
  number: string; // e.g., "001", "002"
  title: string;
  location: string;
  country: string;
  year: number;
  image: string;
  caption: string;
  fullStory: string[];
  camera: string;
  lens: string;
  filmStock?: string;
  photographer: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  subtitle: string;
  content: string[];
  readingTime: string;
  category: string;
}

export interface Edition {
  id: string;
  title: string;
  type: 'Book' | 'Print';
  price: number;
  image: string;
  specs: string[];
  limitedEdition: string;
  description: string;
  stock: number;
}

export interface GuestbookMessage {
  id: string;
  name: string;
  city: string;
  note: string;
  timestamp: string;
}
