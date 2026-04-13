import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoIcon}>✦</span>
              <span className={styles.logoText}>maiz</span>
            </div>
            <p className={styles.brandDesc}>
              Find and Order Food from thousands of restaurants, cafes, and more. Find, order, and enjoy your favourite food.
            </p>
          </div>
          <div className={styles.links}>
            <h4 className={styles.linksTitle}>Helpful Links</h4>
            <ul className={styles.linksList}>
              <li><a href="/">Reviews</a></li>
              <li><a href="/">Bookings</a></li>
              <li><a href="/">Contact</a></li>
              <li><a href="/">For Profile</a></li>
              <li><a href="/">Addresses</a></li>
              <li><a href="/">Add Listing</a></li>
            </ul>
          </div>
          <div className={styles.contact}>
            <h4 className={styles.linksTitle}>Contact Us</h4>
            <p>123 Abc Locality in Islamabad</p>
            <p>Phone: +123 123 456</p>
            <p>Fax: +123 123 456</p>
            <p>Email: office@company.com</p>
            <div className={styles.paymentIcons}>
              <span>💳</span>
              <span>💰</span>
              <span>🏦</span>
            </div>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>© Maiz 2024. All Rights Reserved.</p>
          <div className={styles.socialIcons}>
            <a href="/" aria-label="Twitter">🐦</a>
            <a href="/" aria-label="Instagram">📷</a>
            <a href="/" aria-label="Facebook">👍</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
