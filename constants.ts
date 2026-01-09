
import { Course } from './types';

// Fixed property mismatch errors by aligning with the Course interface in types.ts
export const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Advanced Cardiovascular Life Support (ACLS) Mastery',
    description: 'Comprehensive guide to high-quality CPR, airway management, and immediate post-cardiac arrest care. Certified by medical boards.',
    instructor: 'Dr. Sarah Jenkins, MD',
    partnerName: 'American Heart Association',
    partnerLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=AHA&backgroundColor=ef4444',
    price: 249.00,
    rating: 4.9,
    category: 'Emergency Medicine',
    thumbnail: 'https://picsum.photos/seed/med1/800/600',
    externalUrl: 'https://example.com/acls',
    tags: ['ACLS', 'Emergency', 'CME']
  },
  {
    id: '2',
    title: 'Precision Pharmacology in Geriatric Patients',
    description: 'Understand the complexities of prescribing for the elderly, focusing on pharmacokinetics and avoiding polypharmacy issues.',
    instructor: 'Prof. Michael Chen, PharmD',
    partnerName: 'Global Pharma Academy',
    partnerLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=GPA&backgroundColor=3b82f6',
    price: 189.00,
    rating: 4.7,
    category: 'Pharmacology',
    thumbnail: 'https://picsum.photos/seed/med2/800/600',
    externalUrl: 'https://example.com/pharmacology',
    tags: ['Geriatrics', 'Pharmacology']
  },
  {
    id: '3',
    title: 'Emergency Trauma Radiology',
    description: 'A rapid-response course for interpreting CT and X-ray imaging in high-pressure trauma environments.',
    instructor: 'Dr. Emily Watson, MD',
    partnerName: 'Radiology Institute',
    partnerLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=RI&backgroundColor=10b981',
    price: 299.00,
    rating: 4.8,
    category: 'Radiology',
    thumbnail: 'https://picsum.photos/seed/med3/800/600',
    externalUrl: 'https://example.com/radiology',
    tags: ['Trauma', 'Radiology', 'Emergency']
  },
  {
    id: '4',
    title: 'Medical Ethics in the Digital Age',
    description: 'Navigating patient privacy, telemedicine regulations, and AI diagnostics through an ethical lens.',
    instructor: 'Dr. Robert Vance, PhD',
    partnerName: 'Digital Health Board',
    partnerLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=DHB&backgroundColor=6366f1',
    price: 120.00,
    rating: 4.6,
    category: 'Ethics',
    thumbnail: 'https://picsum.photos/seed/med4/800/600',
    externalUrl: 'https://example.com/ethics',
    tags: ['Ethics', 'Telemedicine', 'AI']
  }
];
