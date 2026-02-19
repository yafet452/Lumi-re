'use client';
import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.grid}`}>
                <div className={styles.col}>
                    <h3 className={styles.logo}>LUMIÈRE</h3>
                    <p className={styles.tagline}>Crafting timeless elegance since 2024. Every piece tells a story of precision and passion.</p>
                    <div className={styles.social}>
                        <a href="#" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="20" x="2" y="2" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" /></svg></a>
                        <a href="#" aria-label="Pinterest"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.08 2.46 7.58 5.97 9.12-.08-.72-.16-1.84.03-2.63.17-.71 1.09-4.63 1.09-4.63s-.28-.55-.28-1.37c0-1.29.75-2.25 1.68-2.25.79 0 1.17.59 1.17 1.3 0 .79-.5 1.98-.77 3.08-.22.92.46 1.67 1.37 1.67 1.65 0 2.91-1.74 2.91-4.24 0-2.22-1.59-3.77-3.87-3.77-2.64 0-4.19 1.98-4.19 4.02 0 .8.31 1.65.69 2.11.08.09.09.17.07.27l-.26 1.04c-.04.17-.14.21-.32.13-1.18-.55-1.92-2.28-1.92-3.67 0-2.98 2.17-5.72 6.25-5.72 3.28 0 5.83 2.34 5.83 5.46 0 3.26-2.06 5.88-4.91 5.88-.96 0-1.86-.5-2.17-1.09l-.59 2.25c-.21.82-.79 1.85-1.17 2.47A10 10 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z" /></svg></a>
                        <a href="#" aria-label="Facebook"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg></a>
                    </div>
                </div>
                <div className={styles.col}>
                    <h4 className={styles.colTitle}>Shop</h4>
                    <Link href="/collections/rings">Rings</Link>
                    <Link href="/collections/necklaces">Necklaces</Link>
                    <Link href="/collections/earrings">Earrings</Link>
                    <Link href="/collections/bracelets">Bracelets</Link>
                </div>
                <div className={styles.col}>
                    <h4 className={styles.colTitle}>Customer Care</h4>
                    <Link href="/contact">Contact Us</Link>
                    <Link href="/shipping">Shipping & Returns</Link>
                    <Link href="/sizing">Ring Sizing Guide</Link>
                    <Link href="/care">Jewelry Care</Link>
                </div>
                <div className={styles.col}>
                    <h4 className={styles.colTitle}>Newsletter</h4>
                    <p className={styles.nlText}>Be the first to discover new collections and exclusive offers.</p>
                    <form className={styles.nlForm} onSubmit={e => e.preventDefault()}>
                        <input type="email" placeholder="Your email" className={styles.nlInput} />
                        <button type="submit" className="btn btn-gold btn-sm">Subscribe</button>
                    </form>
                </div>
            </div>
            <div className={styles.bottom}>
                <div className="container">
                    <div className={styles.bottomInner}>
                        <p>© 2024 Lumière. All rights reserved.</p>
                        <div className={styles.payments}>
                            <span>Visa</span><span>Mastercard</span><span>Amex</span><span>PayPal</span><span>Apple Pay</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
