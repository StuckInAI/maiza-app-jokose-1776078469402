import styles from './MaizSpotlight.module.css';
import { SpotlightItem } from '@/types';

const spotlightItems: SpotlightItem[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=200&fit=crop',
    category: 'Maiz Spotlight',
    title: 'Discover restaurants to love in Islamabad, All in One Place.',
    description: 'Our beautiful guide to places you will want to dine tonight - yesterday, night.',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&h=180&fit=crop',
    category: 'Maiz Spotlight',
    title: 'Discover restaurants to love in Islamabad, All in One Place.',
    description: 'Our beautiful guide to places you will want to dine tonight.',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300&h=180&fit=crop',
    category: 'Maiz Spotlight',
    title: 'Discover restaurants to love in Islamabad, All in One Place.',
    description: 'Our guide to places you will want to dine tonight.',
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=300&h=180&fit=crop',
    category: 'Discover',
    title: 'Discover restaurants to love in Islamabad, All in One Place.',
    description: 'Our beautiful guide to dine tonight.',
  },
];

export default function MaizSpotlight() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Maiz Spotlight</h2>
          <a href="/" className={styles.viewAll}>View All</a>
        </div>
        <div className={styles.featured}>
          <div className={styles.featuredImage}>
            <img src={spotlightItems[0].image} alt={spotlightItems[0].title} className={styles.featuredImg} />
          </div>
          <div className={styles.featuredContent}>
            <span className={styles.categoryBadge}>Maiz Spotlight</span>
            <h3 className={styles.featuredTitle}>{spotlightItems[0].title}</h3>
            <p className={styles.featuredDesc}>{spotlightItems[0].description}</p>
          </div>
        </div>
        <div className={styles.smallGrid}>
          {spotlightItems.slice(1).map((item) => (
            <div key={item.id} className={styles.smallCard}>
              <img src={item.image} alt={item.title} className={styles.smallImg} />
              <span className={styles.smallCategory}>{item.category}</span>
              <h4 className={styles.smallTitle}>{item.title}</h4>
              <p className={styles.smallDesc}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
