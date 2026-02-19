'use client';
import { useState } from 'react';
import Link from 'next/link';
import { searchProducts } from '@/lib/products';
import styles from './SearchOverlay.module.css';

export default function SearchOverlay({ onClose }) {
    const [query, setQuery] = useState('');
    const results = query.length > 1 ? searchProducts(query) : [];

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.container} onClick={e => e.stopPropagation()}>
                <div className={styles.inputWrap}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gray-500)" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                    <input
                        type="text" className={styles.input} placeholder="Search for jewelry..."
                        value={query} onChange={e => setQuery(e.target.value)} autoFocus
                    />
                    <button className={styles.close} onClick={onClose}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                    </button>
                </div>

                {results.length > 0 && (
                    <div className={styles.results}>
                        {results.map(p => (
                            <Link key={p.id} href={`/product/${p.slug}`} className={styles.result} onClick={onClose}>
                                <div className={styles.resultImg}><span>{p.name.charAt(0)}</span></div>
                                <div>
                                    <p className={styles.resultName}>{p.name}</p>
                                    <p className={styles.resultPrice}>${p.price.toLocaleString()}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

                {query.length > 1 && results.length === 0 && (
                    <p className={styles.noResults}>No products found for &ldquo;{query}&rdquo;</p>
                )}
            </div>
        </div>
    );
}
