import type { Testimonial } from '@/types';

const avatar = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=120&q=80`;

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    author: 'Aria Mehta',
    role: 'Creative Director',
    avatar: avatar('photo-1494790108377-be9c29b29330'),
    quote:
      'ROYALE feels like wearing the future. The fit, the finish, the detail — it is couture for the digital age.',
    rating: 5,
  },
  {
    id: 't2',
    author: 'Jordan Blake',
    role: 'Stylist',
    avatar: avatar('photo-1500648767791-00dcc994a43e'),
    quote:
      'Every piece photographs like a campaign. My clients constantly ask where the looks are from.',
    rating: 5,
  },
  {
    id: 't3',
    author: 'Sofia Laurent',
    role: 'Fashion Editor',
    avatar: avatar('photo-1438761681033-6461ffad8d80'),
    quote:
      'The streetwear line is genuinely next level. Premium materials, fearless silhouettes.',
    rating: 4,
  },
  {
    id: 't4',
    author: 'Liam Carter',
    role: 'Photographer',
    avatar: avatar('photo-1507003211169-0a1dd7228f2d'),
    quote:
      'Minimal, dark, luxurious. ROYALE nails the aesthetic I have been chasing for years.',
    rating: 5,
  },
];
