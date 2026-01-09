
import { Course } from './types';

export const DIRECTORY_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Certified Infection Control (CIC) Prep Course',
    description: 'Comprehensive preparation for the CBIC examination, covering identification of infectious disease processes and surveillance.',
    instructor: 'Dr. Linda Ross',
    partnerName: 'MOH Academy',
    partnerLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=MOH&backgroundColor=0f766e',
    price: 150,
    rating: 4.9,
    category: 'Infection Control',
    thumbnail: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    externalUrl: 'https://example.com/cic-prep',
    tags: ['Certification', 'Nursing', 'Board Prep']
  },
  {
    id: 'c2',
    title: 'Basic Life Support (BLS) for Providers',
    description: 'American Heart Association (AHA) certified training for healthcare professionals on high-quality CPR and AED usage.',
    instructor: 'AHA Certified Trainers',
    partnerName: 'AHA Training Center',
    partnerLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=AHA&backgroundColor=ef4444',
    price: 'Free',
    rating: 4.8,
    category: 'Emergency Medicine',
    thumbnail: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800',
    externalUrl: 'https://example.com/bls-aha',
    tags: ['CME', 'Life Support', 'Essential']
  },
  {
    id: 'c3',
    title: 'Advanced Trauma Life Support (ATLS)',
    description: 'A systematic, concise approach to the early care of trauma patients. Essential for ER doctors and surgeons.',
    instructor: 'Dr. James Miller',
    partnerName: 'Saudi Commission (SCFHS)',
    partnerLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=SCF&backgroundColor=14b8a6',
    price: 450,
    rating: 5.0,
    category: 'Surgery',
    thumbnail: 'https://images.unsplash.com/photo-1579154235884-3320231b04d4?auto=format&fit=crop&q=80&w=800',
    externalUrl: 'https://example.com/atls-scfhs',
    tags: ['Trauma', 'Advanced', 'SCFHS']
  },
  {
    id: 'c4',
    title: 'Introduction to Medical AI Diagnostics',
    description: 'Explore how machine learning is revolutionizing radiology and pathology diagnostics in modern hospitals.',
    instructor: 'Prof. Alan Turing',
    partnerName: 'Coursera x Stanford',
    partnerLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=CO&backgroundColor=2563eb',
    price: 'Free',
    rating: 4.7,
    category: 'Radiology',
    thumbnail: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800',
    externalUrl: 'https://example.com/med-ai',
    tags: ['Technology', 'Radiology', 'AI']
  },
  {
    id: 'c5',
    title: 'Pediatric Advanced Life Support (PALS)',
    description: 'Specialized training for pediatric emergencies, including respiratory failure and shock management.',
    instructor: 'Dr. Sarah Kidder',
    partnerName: 'Global Health Partners',
    partnerLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=GH&backgroundColor=0d9488',
    price: 199,
    rating: 4.8,
    category: 'Pediatrics',
    thumbnail: 'https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&q=80&w=800',
    externalUrl: 'https://example.com/pals-global',
    tags: ['Pediatrics', 'Critical Care']
  }
];
