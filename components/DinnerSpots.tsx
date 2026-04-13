import Link from 'next/link';
import styles from './DinnerSpots.module.css';
import RestaurantCard from './RestaurantCard';
import { Restaurant } from '@/types';

const dinnerRestaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Fuòco',
    cuisine: 'European & Italian Cuisine',
    rating: 4.7,
    reviewCount: 245,
    priceRange: 'Rs. 1,500',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=220&fit=crop',
    location: 'Islamabad',
    badge: 'SOLD OUT',
  },
  {
    id: '2',
    name: 'Bistro Noir',
    cuisine: 'French Bistro',
    rating: 4.5,
    reviewCount: 189,
    priceRange: 'Rs. 1,200',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=220&fit=crop',
    location: 'Lahore',
  },
  {
    id: '3',
    name: 'Ginamerto',
    cuisine: 'Mediterranean Kitchen',
    rating: 4.3,
    reviewCount: 156,
    priceRange: 'Rs. 1,800',
    image: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=400&h=220&fit=crop',
    location: 'Karachi',
  },
  {
    id: '4',
    name: 'The Carnivore',
    cuisine: 'Steak & Grill Restaurant',
    rating: 4.8,
    reviewCount: 312,
    priceRange: 'Rs. 2,500',
    image: 'https://images.unsplash.com/photo-1544025162-d76594e8cef1?w=400&h=220&fit=crop',
    location: 'Islamabad',
  },
];

export default function DinnerSpots() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Dinner Spots</h2>
          <div className={styles.headerRight}>
            <Link href="/" className={styles.viewAll}>View All</Link>
            <button className={styles.navBtn}>‹</button>
            <button className={styles.navBtn}>›</button>
          </div>
        </div>
        <div className={styles.grid}>
          {dinnerRestaurants.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      </div>
    </section>
  );
}
