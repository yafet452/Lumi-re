'use client';
import { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getCollectionBySlug, getProductsByCollection } from '@/lib/products';
import styles from './page.module.css';

export default function CollectionPage() {
    const { slug } = useParams();
    const collection = getCollectionBySlug(slug);
    const allProducts = getProductsByCollection(slug);
    const [sortBy, setSortBy] = useState('featured');
    const [priceRange, setPriceRange] = useState('all');

    const filtered = useMemo(() => {
        let result = [...allProducts];
        if (priceRange === 'under1000') result = result.filter(p => p.price < 1000);
        else if (priceRange === '1000-3000') result = result.filter(p => p.price >= 1000 && p.price <= 3000);
        else if (priceRange === 'over3000') result = result.filter(p => p.price > 3000);

        if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
        else if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
        else if (sortBy === 'newest') result.sort((a, b) => (b.badge === 'New' ? 1 : 0) - (a.badge === 'New' ? 1 : 0));
        return result;
    }, [allProducts, sortBy, priceRange]);

    if (!collection) return <div className="container section"><h1>Collection Not Found</h1></div>;

    return (
        <div className={styles.page}>
            {/* Breadcrumb */}
            <div className="container">
                <nav className={styles.breadcrumb}>
                    <Link href="/">Home</Link> <span>/</span> <span>{collection.name}</span>
                </nav>
            </div>

            {/* Banner */}
            <div className={styles.banner}>
                <h1 className={styles.bannerTitle}>{collection.name}</h1>
                <p className={styles.bannerSub}>{collection.description}</p>
            </div>

            <div className={`container ${styles.layout}`}>
                {/* Sidebar Filters */}
                <aside className={styles.sidebar}>
                    <div className={styles.filterGroup}>
                        <h4 className={styles.filterTitle}>Price Range</h4>
                        {[['all', 'All Prices'], ['under1000', 'Under $1,000'], ['1000-3000', '$1,000 – $3,000'], ['over3000', 'Over $3,000']].map(([val, label]) => (
                            <label key={val} className={styles.filterOption}>
                                <input type="radio" name="price" checked={priceRange === val} onChange={() => setPriceRange(val)} />
                                <span>{label}</span>
                            </label>
                        ))}
                    </div>
                    <div className={styles.filterGroup}>
                        <h4 className={styles.filterTitle}>Sort By</h4>
                        <select className="form-input form-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                            <option value="featured">Featured</option>
                            <option value="price-asc">Price: Low to High</option>
                            <option value="price-desc">Price: High to Low</option>
                            <option value="newest">Newest</option>
                        </select>
                    </div>
                </aside>

                {/* Product Grid */}
                <div className={styles.products}>
                    <p className={styles.resultCount}>{filtered.length} products</p>
                    <div className="product-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                        {filtered.map(p => (
                            <Link key={p.id} href={`/product/${p.slug}`} className="product-card">
                                <div className="product-card-image">
                                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px', fontFamily: 'var(--font-heading)', color: 'var(--gold)' }}>{p.name.charAt(0)}</div>
                                    {p.badge && <span className={`badge ${p.badge === 'Best Seller' ? 'badge-gold' : 'badge-new'} product-card-badge`}>{p.badge}</span>}
                                </div>
                                <div className="product-card-info">
                                    <p className="product-card-name">{p.name}</p>
                                    <p className="product-card-price">
                                        ${p.price.toLocaleString()}
                                        {p.compareAtPrice && <span className="compare">${p.compareAtPrice.toLocaleString()}</span>}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                    {filtered.length === 0 && <p className={styles.noResults}>No products match your filters.</p>}
                </div>
            </div>
        </div>
    );
}
