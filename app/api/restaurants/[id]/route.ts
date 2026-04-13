import { NextRequest, NextResponse } from 'next/server';
import { Restaurant } from '@/types';

const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Fuòco',
    cuisine: 'European & Italian Cuisine',
    rating: 4.7,
    reviewCount: 245,
    priceRange: 'Rs. 1,500',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=250&fit=crop',
    location: 'Islamabad',
    sponsored: true,
  },
  {
    id: '2',
    name: 'Bistro Noir',
    cuisine: 'French Bistro',
    rating: 4.5,
    reviewCount: 189,
    priceRange: 'Rs. 1,200',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=250&fit=crop',
    location: 'Lahore',
    sponsored: true,
  },
  {
    id: '3',
    name: 'Ginamerto',
    cuisine: 'Mediterranean Kitchen',
    rating: 4.3,
    reviewCount: 156,
    priceRange: 'Rs. 1,800',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=250&fit=crop',
    location: 'Karachi',
    sponsored: true,
  },
  {
    id: '4',
    name: 'The Carnivore',
    cuisine: 'Steak & Grill Restaurant',
    rating: 4.8,
    reviewCount: 312,
    priceRange: 'Rs. 2,500',
    image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=400&h=250&fit=crop',
    location: 'Islamabad',
    sponsored: true,
  },
];

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const restaurant = restaurants.find((r) => r.id === params.id);
  if (!restaurant) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  return NextResponse.json(restaurant);
}
