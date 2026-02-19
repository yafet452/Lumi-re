'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import CartDrawer from '@/components/CartDrawer';
import SearchOverlay from '@/components/SearchOverlay';
import styles from './Header.module.css';

export default function Header() {
    const { cartCount, isOpen, setIsOpen } = useCart();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);

    const navLinks = [
        { label: 'Rings', href: '/collections/rings' },
        { label: 'Necklaces', href: '/collections/necklaces' },
        { label: 'Earrings', href: '/collections/earrings' },
        { label: 'Bracelets', href: '/collections/bracelets' },
    ];

    return (
        <>
            <header className={styles.header}>
                <div className={`container ${styles.inner}`}>
                    {/* Mobile menu toggle */}
                    <button className={styles.hamburger} onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
                        <span className={`${styles.line} ${mobileOpen ? styles.lineOpen : ''}`} />
                        <span className={`${styles.line} ${mobileOpen ? styles.lineOpen : ''}`} />
                        <span className={`${styles.line} ${mobileOpen ? styles.lineOpen : ''}`} />
                    </button>

                    {/* Logo */}
                    <Link href="/" className={styles.logo}>LUMIÈRE</Link>

                    {/* Desktop Nav */}
                    <nav className={styles.nav}>
                        {navLinks.map(link => (
                            <Link key={link.href} href={link.href} className={styles.navLink}>{link.label}</Link>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div className={styles.actions}>
                        <button className={styles.iconBtn} onClick={() => setSearchOpen(true)} aria-label="Search">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                        </button>
                        <button className={styles.iconBtn} onClick={() => setIsOpen(true)} aria-label="Cart">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
                            {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
                        </button>
                    </div>
                </div>

                {/* Mobile Nav */}
                {mobileOpen && (
                    <>
                        <div className="overlay" onClick={() => setMobileOpen(false)} />
                        <nav className={styles.mobileNav}>
                            {navLinks.map(link => (
                                <Link key={link.href} href={link.href} className={styles.mobileLink} onClick={() => setMobileOpen(false)}>{link.label}</Link>
                            ))}
                        </nav>
                    </>
                )}
            </header>

            <CartDrawer />
            {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
        </>
    );
}
