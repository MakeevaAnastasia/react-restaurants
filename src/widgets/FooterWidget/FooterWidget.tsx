import styles from './FooterWidget.module.scss';

export const FooterWidget = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topSection}>
          <div className={styles.logoSection}>
            <span className={styles.logoUber}>UBER</span>
            <span className={styles.logoEats}>EATS</span>
          </div>
          <select className={styles.langSelect}>
            <option>Русский</option>
            <option>English</option>
            <option>Español</option>
          </select>
          <div className={styles.socialIcons}>
            {[1, 2, 3].map((i) => (
              <a key={i} href="#" className={styles.socialIcon} aria-label="Соцсеть">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-2-2 2-2 2 2-2 2zm2-4c0 2-1.62 3.68-3.68 3.68-1.22 0-2.32-.48-3.12-1.28L2 20l1.41-1.41C4.83 17.17 7.25 16 10 16c2 0 3.68-1.68 3.68-3.68 0-2-1.68-3.68-3.68-3.68-1.22 0-2.32.48-3.12 1.28L2 6l1.41 1.41C4.83 8.83 7.25 10 10 10c2 0 3.68-1.68 3.68-3.68 0-2-1.68-3.68-3.68-3.68z" />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className={styles.columns}>
          <div className={styles.column}>
            <h4>Об UberEats</h4>
            <ul>
              <li><a href="#">Станьте партнёром по доставке</a></li>
              <li><a href="#">Станьте партнёром-рестораном</a></li>
            </ul>
          </div>
          <div className={styles.column}>
            <h4>Все города</h4>
            <ul>
              <li><a href="#">Цены</a></li>
              <li><a href="#">Помощь</a></li>
              <li><a href="#">FAQs</a></li>
            </ul>
          </div>
          <div className={styles.column}>
            <div className={styles.storeBadges}>
              <a href="#" className={styles.storeBadge}>App Store</a>
              <a href="#" className={styles.storeBadge}>Google Play</a>
            </div>
          </div>
        </div>

        <div className={styles.legal}>
          <div>© 2025 Inc.</div>
          <div className={styles.legalLinks}>
            <a href="#" className={styles.legalLink}>Обработка персональных данных</a>
            <a href="#" className={styles.legalLink}>Пользовательское соглашение</a>
          </div>
        </div>
      </div>
    </footer>
  );
};