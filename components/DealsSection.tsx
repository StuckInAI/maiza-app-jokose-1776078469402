import styles from './DealsSection.module.css';

const deals = [
  {
    id: '1',
    title: 'Upto 40% off with categories & Partner restaurants',
    bgColor: '#2e7d32',
    textColor: 'white',
    badge: '40% OFF',
  },
  {
    id: '2',
    title: 'Exclusive discounts on every visit. New offer on food for just Rs. 899',
    bgColor: '#1a1a2e',
    textColor: 'white',
    badge: 'Rs.899',
  },
  {
    id: '3',
    title: 'MyCover makes money go further through magic',
    bgColor: '#e8372c',
    textColor: 'white',
    badge: 'COVER',
  },
];

export default function DealsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Deals, Discounts & Partner Offers</h2>
          <a href="/" className={styles.viewAll}>View All</a>
        </div>
        <div className={styles.grid}>
          {deals.map((deal) => (
            <div
              key={deal.id}
              className={styles.dealCard}
              style={{ background: deal.bgColor }}
            >
              <div className={styles.dealBadge}>{deal.badge}</div>
              <p className={styles.dealTitle} style={{ color: deal.textColor }}>
                {deal.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
