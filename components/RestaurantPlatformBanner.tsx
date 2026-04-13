import styles from './RestaurantPlatformBanner.module.css';

export default function RestaurantPlatformBanner() {
  return (
    <section className={styles.banner}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>
            Restaurateurs! Discover The World's Most Complete Restaurant Platform.
          </h2>
          <div className={styles.storeButtons}>
            <a href="/" className={styles.storeBtn}>
              <span className={styles.storeBtnIcon}>🍎</span>
              <div>
                <span className={styles.storeSmall}>Download on the</span>
                <span className={styles.storeBig}>App Store</span>
              </div>
            </a>
            <a href="/" className={styles.storeBtn}>
              <span className={styles.storeBtnIcon}>▶</span>
              <div>
                <span className={styles.storeSmall}>Get it on</span>
                <span className={styles.storeBig}>Google Play</span>
              </div>
            </a>
          </div>
        </div>
        <div className={styles.imageWrapper}>
          <div className={styles.mockup}></div>
        </div>
      </div>
    </section>
  );
}
