import type { Review } from '@/types';

export const reviews: Review[] = [
  {
    id: 'r1',
    productId: '*',
    author: 'Nina R.',
    rating: 5,
    date: '2 weeks ago',
    body: 'Exceeded expectations. The fabric quality is unreal for the price and the fit is perfect.',
  },
  {
    id: 'r2',
    productId: '*',
    author: 'Marcus T.',
    rating: 4,
    date: '1 month ago',
    body: 'Looks even better in person. Shipping was fast and the packaging felt premium.',
  },
  {
    id: 'r3',
    productId: '*',
    author: 'Elena K.',
    rating: 5,
    date: '3 days ago',
    body: 'Obsessed. Already ordered two more colors. This is my new go-to brand.',
  },
];

export const getReviewsForProduct = (productId: string): Review[] =>
  reviews.map((r) => ({ ...r, productId }));
