'use client';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getProductBySlug, getProductsByCollection } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import styles from './page.module.css';

export default function ProductPage() {
    const { slug } = useParams();
    const product = getProductBySlug(slug);
    const { addToCart } = useCart();
    const [selectedVariants, setSelectedVariants] = useState({});
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');
    const [activeImage, setActiveImage] = useState(0);

    if (!product) return <div className="container section"><h1>Product Not Found</h1></div>;

    const related = getProductsByCollection(product.collection).filter(p => p.id !== product.id).slice(0, 3);

    const handleVariant = (variantName, option) => {
        setSelectedVariants(prev => ({ ...prev, [variantName]: option }));
    };

    const handleAddToCart = () => {
        addToCart(product, selectedVariants, quantity);
    };

    return (
        <div className={styles.page}>
            <div className="container">
                {/* Breadcrumb */}
                <nav className={styles.breadcrumb}>
                    <Link href="/">Home</Link> <span>/</span>
                    <Link href={`/collections/${product.collection}`}>{product.collection.charAt(0).toUpperCase() + product.collection.slice(1)}</Link>
                    <span>/</span> <span>{product.name}</span>
                </nav>

                {/* Product Detail */}
                <div className={styles.detail}>
                    {/* Images */}
                    <div className={styles.gallery}>
                        <div className={styles.mainImage}>
                            <div className={styles.imgPlaceholder}>
                                <span>{product.name.charAt(0)}</span>
                            </div>
                        </div>
                        <div className={styles.thumbs}>
                            {product.images.map((_, i) => (
                                <button key={i} className={`${styles.thumb} ${activeImage === i ? styles.thumbActive : ''}`} onClick={() => setActiveImage(i)}>
                                    <span>{product.name.charAt(0)}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Info */}
                    <div className={styles.info}>
                        {product.badge && <span className={`badge ${product.badge === 'Best Seller' ? 'badge-gold' : 'badge-new'}`}>{product.badge}</span>}
                        <h1 className={styles.name}>{product.name}</h1>
                        <div className={styles.priceRow}>
                            <span className={styles.price}>${product.price.toLocaleString()}</span>
                            {product.compareAtPrice && <span className={styles.compare}>${product.compareAtPrice.toLocaleString()}</span>}
                        </div>
                        <div className={styles.ratingRow}>
                            <div className="stars">
                                {[...Array(5)].map((_, i) => <span key={i} className={i < Math.floor(product.rating) ? 'star' : 'star star-empty'}>★</span>)}
                            </div>
                            <span className={styles.reviewCount}>{product.rating} ({product.reviewCount} reviews)</span>
                        </div>
                        <p className={styles.desc}>{product.description}</p>

                        {/* Variants */}
                        {product.variants.map(v => (
                            <div key={v.id} className={styles.variantGroup}>
                                <p className="form-label">{v.name}</p>
                                <div className={styles.variantOptions}>
                                    {v.options.map(opt => (
                                        <button key={opt} className={`${styles.variantBtn} ${selectedVariants[v.name] === opt ? styles.variantActive : ''}`} onClick={() => handleVariant(v.name, opt)}>{opt}</button>
                                    ))}
                                </div>
                            </div>
                        ))}

                        {/* Quantity + Add to Cart */}
                        <div className={styles.addRow}>
                            <div className={styles.qtyControl}>
                                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
                                <span>{quantity}</span>
                                <button onClick={() => setQuantity(q => q + 1)}>+</button>
                            </div>
                            <button className="btn btn-primary btn-lg" style={{ flex: 1 }} onClick={handleAddToCart}>Add to Cart</button>
                        </div>

                        {/* Trust badges */}
                        <div className={styles.trust}>
                            <div className={styles.trustItem}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                                <span>Secure Checkout</span>
                            </div>
                            <div className={styles.trustItem}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                                <span>Free Shipping</span>
                            </div>
                            <div className={styles.trustItem}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" /></svg>
                                <span>30-Day Returns</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className={styles.tabs}>
                    <div className={styles.tabNav}>
                        {['description', 'specifications', 'reviews'].map(tab => (
                            <button key={tab} className={`${styles.tabBtn} ${activeTab === tab ? styles.tabActive : ''}`} onClick={() => setActiveTab(tab)}>
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </div>
                    <div className={styles.tabContent}>
                        {activeTab === 'description' && <p>{product.description}</p>}
                        {activeTab === 'specifications' && (
                            <table className={styles.specTable}>
                                <tbody>
                                    {Object.entries(product.metafields).map(([key, val]) => (
                                        <tr key={key}><td className={styles.specKey}>{key.charAt(0).toUpperCase() + key.slice(1)}</td><td>{val}</td></tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                        {activeTab === 'reviews' && <p className={styles.reviewsPlaceholder}>{product.reviewCount} reviews — ★ {product.rating} average</p>}
                    </div>
                </div>

                {/* Related Products */}
                {related.length > 0 && (
                    <section style={{ marginTop: 'var(--space-3xl)' }}>
                        <h2 className="section-title" style={{ marginBottom: 'var(--space-xl)' }}>You May Also Like</h2>
                        <div className="product-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                            {related.map(p => (
                                <Link key={p.id} href={`/product/${p.slug}`} className="product-card">
                                    <div className="product-card-image">
                                        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px', fontFamily: 'var(--font-heading)', color: 'var(--gold)' }}>{p.name.charAt(0)}</div>
                                    </div>
                                    <div className="product-card-info">
                                        <p className="product-card-name">{p.name}</p>
                                        <p className="product-card-price">${p.price.toLocaleString()}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
