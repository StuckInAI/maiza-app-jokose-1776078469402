import Link from 'next/link';
import styles from './RestaurantCard.module.css';
import { Restaurant } from '@/types';

export default function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const stars = Math.round(restaurant.rating);
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={restaurant.image} alt={restaurant.name} className={styles.image} />
        {restaurant.sponsored && <span className={styles.sponsored}>Sponsored</span>}
        <button className={styles.heartBtn}>♡</button>
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{restaurant.name}</h3>
        <p className={styles.cuisine}>{restaurant.cuisine}</p>
        <div className={styles.meta}>
          <span className={styles.stars}>
            {'★'.repeat(stars)}{'☆'.repeat(5 - stars)}
          </span>
          <span className={styles.rating}>{restaurant.rating}</span>
          <span className={styles.reviews}>({restaurant.reviewCount})</span>
        </div>
        <p className={styles.price}>{restaurant.priceRange}</p>
        <div className={styles.actions}>
          <Link href={`/restaurant/${restaurant.id}`} className={styles.orderBtn}>Order Now</Link>
          <Link href={`/restaurant/${restaurant.id}`} className={styles.reserveBtn}>Reserve Table</Link>
        </div>
      </div>
    </div>
  );
}
