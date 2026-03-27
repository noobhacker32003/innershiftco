export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  isBestSeller?: boolean;
  isLimited?: boolean;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    slug: 'discipline-journal',
    name: 'The Discipline Journal',
    price: 45,
    description: 'A structured 90-day journal designed to build iron-clad habits and unwavering discipline.',
    image: 'https://picsum.photos/seed/journal/600/800',
    category: 'Productivity',
    isBestSeller: true
  },
  {
    id: '2',
    slug: 'performance-hoodie',
    name: 'InnerShift Performance Hoodie',
    price: 85,
    description: 'Premium heavyweight hoodie engineered for comfort and focus during your deepest work sessions.',
    image: 'https://picsum.photos/seed/hoodie/600/800',
    category: 'Apparel',
    isLimited: true
  },
  {
    id: '3',
    slug: 'focus-flow-supplement',
    name: 'Focus Flow Supplement',
    price: 55,
    description: 'Natural nootropic blend to enhance cognitive performance and sustained mental clarity.',
    image: 'https://picsum.photos/seed/supplement/600/800',
    category: 'Wellness'
  },
  {
    id: '4',
    slug: 'stoic-mindset-course',
    name: 'The Stoic Mindset Course',
    price: 199,
    description: 'Comprehensive digital program on applying ancient wisdom to modern challenges.',
    image: 'https://picsum.photos/seed/course/600/800',
    category: 'Education',
    isBestSeller: true
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'James Harrison',
    rating: 5,
    comment: 'The Discipline Journal completely changed my morning routine. I feel more focused than ever.',
    date: '2 weeks ago'
  },
  {
    id: '2',
    name: 'David Miller',
    rating: 5,
    comment: 'High quality gear. The hoodie fits perfectly and feels premium. Worth every penny.',
    date: '1 month ago'
  },
  {
    id: '3',
    name: 'Marcus Thorne',
    rating: 4,
    comment: 'The Focus Flow supplement actually works. No jitters, just steady energy.',
    date: '3 days ago'
  }
];
