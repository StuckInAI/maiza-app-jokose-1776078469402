import styles from './GreatFoodSection.module.css';

const goingOnTop = [
  { id: '1', name: 'The Garden Park', rating: 4.5, cuisine: 'Park & Outdoor', reviews: 120 },
  { id: '2', name: 'Urbanity Kitchen', rating: 4.2, cuisine: 'Modern Kitchen', reviews: 98 },
  { id: '3', name: 'Urban Feast', rating: 4.0, cuisine: 'Street Food', reviews: 75 },
  { id: '4', name: 'Saffron Table', rating: 4.6, cuisine: 'Asian Cuisine', reviews: 210 },
];

const hotOnMaiz = [
  { id: '1', name: 'Royal Bites', rating: 4.7, cuisine: 'Fine Dining', reviews: 300 },
  { id: '2', name: 'Fireclay Pizza', rating: 4.3, cuisine: 'Pizza & Pasta', reviews: 180 },
  { id: '3', name: 'Smokehouse', rating: 4.5, cuisine: 'BBQ & Grill', reviews: 250 },
  { id: '4', name: 'The Food District', rating: 4.1, cuisine: 'Food Court', reviews: 90 },
];

const mostReviewed = [
  { id: '1', name: "Farmer's Grill", rating: 4.8, cuisine: 'Farm to Table', reviews: 520 },
  { id: '2', name: 'Epicurean Hot', rating: 4.6, cuisine: 'Gourmet Kitchen', reviews: 440 },
  { id: '3', name: 'The Daily Grind', rating: 4.4, cuisine: 'Cafe & Bistro', reviews: 380 },
  { id: '4', name: 'Eldorado Latte', rating: 4.3, cuisine: 'Coffee & Desserts', reviews: 320 },
];

function FoodListItem({ name, cuisine, rating }: { name: string; cuisine: string; rating: number }) {
  return (
    <div className={styles.listItem}>
      <div className={styles.listItemImg}></div>
      <div className={styles.listItemInfo}>
        <span className={styles.listItemName}>{name}</span>
        <span className={styles.listItemCuisine}>{cuisine}</span>
      </div>
      <div className={styles.listItemRight}>
        <span className={styles.listItemRating}>★ {rating}</span>
        <button className={styles.heartSmall}>♡</button>
      </div>
    </div>
  );
}

export default function GreatFoodSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.headerCenter}>
          <h2 className={styles.title}>Great food is closer than you think</h2>
          <p className={styles.subtitle}>Explore delicious cafes and order from Top-rated restaurants.</p>
        </div>
        <div className={styles.columns}>
          <div className={styles.column}>
            <div className={styles.columnHeader}>
              <span className={styles.columnIcon} style={{ background: '#ff6b35' }}>⚡</span>
              <h3 className={styles.columnTitle}>Going On Top</h3>
            </div>
            {goingOnTop.map((item) => (
              <FoodListItem key={item.id} name={item.name} cuisine={item.cuisine} rating={item.rating} />
            ))}
            <button className={styles.viewAllBtn}>View All</button>
          </div>
          <div className={styles.column}>
            <div className={styles.columnHeader}>
              <span className={styles.columnIcon} style={{ background: '#e8372c' }}>🔥</span>
              <h3 className={styles.columnTitle}>Hot On Maiz</h3>
            </div>
            {hotOnMaiz.map((item) => (
              <FoodListItem key={item.id} name={item.name} cuisine={item.cuisine} rating={item.rating} />
            ))}
            <button className={styles.viewAllBtn}>Place All</button>
          </div>
          <div className={styles.column}>
            <div className={styles.columnHeader}>
              <span className={styles.columnIcon} style={{ background: '#f5a623' }}>⭐</span>
              <h3 className={styles.columnTitle}>Most Reviewed</h3>
            </div>
            {mostReviewed.map((item) => (
              <FoodListItem key={item.id} name={item.name} cuisine={item.cuisine} rating={item.rating} />
            ))}
            <button className={styles.viewAllBtn}>View All</button>
          </div>
        </div>
      </div>
    </section>
  );
}
