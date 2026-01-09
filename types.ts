
export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  partnerName: string;
  partnerLogo: string;
  price: number | 'Free';
  rating: number;
  category: string;
  thumbnail: string;
  externalUrl: string;
  tags: string[];
}

export interface FilterState {
  searchQuery: string;
  category: string;
  provider: string;
  priceType: 'All' | 'Free' | 'Paid';
}
