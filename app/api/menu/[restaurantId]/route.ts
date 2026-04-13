import { NextRequest, NextResponse } from 'next/server';
import { MenuItem } from '@/types';

const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Caprice',
    description: 'tomato sauce, cheese, ham, mushrooms, oregano',
    price: 1500,
    originalPrice: 2000,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=120&h=90&fit=crop',
    category: 'Pizza',
  },
  {
    id: '2',
    name: "Children's Pizza - Large",
    description: 'tomato sauce, cheese, ham, olives',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=120&h=90&fit=crop',
    category: 'Pizza',
  },
  {
    id: '3',
    name: 'Cheese Pizza',
    description: 'tomato sauce, cheese, ham, mushrooms, oregano',
    price: 2300,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=120&h=90&fit=crop',
    category: 'Pizza',
  },
  {
    id: '4',
    name: 'Double Cheese',
    description: 'tomato sauce, cheese, ham, olives',
    price: 1350,
    image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=120&h=90&fit=crop',
    category: 'Pizza',
  },
  {
    id: '5',
    name: 'Caprice',
    description: 'tomato sauce, cheese, ham, mushrooms, oregano',
    price: 1500,
    originalPrice: 2000,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=120&h=90&fit=crop',
    category: 'Cold Appetizers',
  },
  {
    id: '6',
    name: "Children's Pizza - Large",
    description: 'tomato sauce, cheese, ham, olives',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=120&h=90&fit=crop',
    category: 'Cold Appetizers',
  },
  {
    id: '7',
    name: 'Cheese Pizza',
    description: 'tomato sauce, cheese, ham, mushrooms, oregano',
    price: 2300,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=120&h=90&fit=crop',
    category: 'Cold Appetizers',
  },
  {
    id: '8',
    name: 'Double Cheese',
    description: 'tomato sauce, cheese, ham, olives',
    price: 1350,
    image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=120&h=90&fit=crop',
    category: 'Cold Appetizers',
  },
  {
    id: '9',
    name: 'Mango Smoothie',
    description: 'Fresh mango, yogurt, honey',
    price: 650,
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=120&h=90&fit=crop',
    category: 'Beverages',
  },
  {
    id: '10',
    name: 'Lemon Ice Tea',
    description: 'Fresh lemon, tea, sugar',
    price: 450,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=120&h=90&fit=crop',
    category: 'Beverages',
  },
];

export async function GET(request: NextRequest, { params }: { params: { restaurantId: string } }) {
  return NextResponse.json(menuItems);
}
