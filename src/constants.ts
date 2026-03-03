import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'limorena-original-6pack',
    name: 'Limorena Original - 6 Pack',
    price: 24.99,
    description: 'Our signature artisan limeade. Perfectly balanced with filtered water, fresh limes, and premium brown sugar.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800',
    ingredients: ['Filtered Water', 'Fresh Limes', 'Brown Sugar'],
    size: '12oz Bottles (6 Pack)'
  },
  {
    id: 'limorena-original-12pack',
    name: 'Limorena Original - 12 Pack',
    price: 44.99,
    description: 'Double the refreshment. Our signature artisan limeade in a convenient 12-pack.',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=800',
    ingredients: ['Filtered Water', 'Fresh Limes', 'Brown Sugar'],
    size: '12oz Bottles (12 Pack)'
  },
  {
    id: 'limorena-original-single',
    name: 'Limorena Original - Single',
    price: 4.50,
    description: 'The perfect single serving of Miami sunshine. Refreshing and pure.',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800',
    ingredients: ['Filtered Water', 'Fresh Limes', 'Brown Sugar'],
    size: '12oz Bottle'
  }
];
