'use client';
import Link from 'next/link';
import { collections, getFeaturedProducts, getNewArrivals, testimonials } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import styles from './page.module.css';

export default function Home() {
  const featured = getFeaturedProducts();
  const newArrivals = getNewArrivals();
  const { addToCart } = useCart();

  return (
    <>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={`container ${styles.heroContent}`}>
          <p className={styles.heroTag}>New Collection 2024</p>
          <h1 className={styles.heroTitle}>Where Elegance Meets<br />Timeless Craft</h1>
          <p className={styles.heroSub}>Discover handcrafted jewelry that tells your story. Each piece born from passion, precision, and the world&apos;s finest materials.</p>
          <div className={styles.heroCtas}>
            <Link href="/collections/rings" className="btn btn-white btn-lg">Shop Now</Link>
            <Link href="/collections/necklaces" className="btn btn-outline btn-lg" style={{ borderColor: '#fff', color: '#fff' }}>Explore Collections</Link>
          </div>
        </div>
      </section>

      {/* ── COLLECTIONS ── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Collections</h2>
            <p className="section-subtitle">Curated with intention. Every collection is a world unto itself.</p>
          </div>
          <div className={styles.collGrid}>
            {collections.map((col, i) => (
              <Link key={col.slug} href={`/collections/${col.slug}`} className={styles.collCard} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className={styles.collImg}><span className={styles.collInitial}>{col.name.charAt(0)}</span></div>
                <h3 className={styles.collName}>{col.name}</h3>
                <p className={styles.collCount}>{col.count} pieces</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED / BEST SELLERS ── */}
      <section className="section" style={{ background: 'var(--ivory)' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Best Sellers</h2>
            <p className="section-subtitle">Our most loved pieces, chosen by customers worldwide.</p>
          </div>
          <div className="product-grid">
            {featured.map(p => (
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
        </div>
      </section>

      {/* ── BRAND STORY ── */}
      <section className="section">
        <div className={`container ${styles.story}`}>
          <div className={styles.storyImg}><span style={{ fontSize: '64px', fontFamily: 'var(--font-heading)', color: 'var(--gold)' }}>L</span></div>
          <div className={styles.storyText}>
            <h2 className="section-title" style={{ textAlign: 'left' }}>Our Craft, Your Story</h2>
            <p>Every Lumière piece begins as a sketch in our Parisian atelier. Our master jewelers bring four generations of expertise to every cut, every setting, every polish. We source only conflict-free diamonds and responsibly mined precious metals.</p>
            <p>The result: jewelry that doesn&apos;t just adorn — it endures. Passed down through generations, each piece carries its own history alongside yours.</p>
            <Link href="/collections/rings" className="btn btn-outline" style={{ marginTop: '16px' }}>Discover Our Process</Link>
          </div>
        </div>
      </section>

      {/* ── NEW ARRIVALS ── */}
      <section className="section" style={{ background: 'var(--ivory)' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">New Arrivals</h2>
            <p className="section-subtitle">The latest additions to our collection.</p>
          </div>
          <div className="product-grid">
            {newArrivals.map(p => (
              <Link key={p.id} href={`/product/${p.slug}`} className="product-card">
                <div className="product-card-image">
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px', fontFamily: 'var(--font-heading)', color: 'var(--gold)' }}>{p.name.charAt(0)}</div>
                  <span className="badge badge-new product-card-badge">New</span>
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
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">What Our Clients Say</h2>
            <p className="section-subtitle">Real stories from the Lumière community.</p>
          </div>
          <div className={styles.testGrid}>
            {testimonials.map(t => (
              <div key={t.id} className={styles.testCard}>
                <div className="stars" style={{ marginBottom: '12px' }}>
                  {[...Array(t.rating)].map((_, i) => <span key={i} className="star">★</span>)}
                </div>
                <p className={styles.testText}>&ldquo;{t.text}&rdquo;</p>
                <div className={styles.testAuthor}>
                  <div className={styles.testAvatar}>{t.name.charAt(0)}</div>
                  <div>
                    <p className={styles.testName}>{t.name}</p>
                    <p className={styles.testLoc}>{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className={styles.newsletter}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title" style={{ color: 'var(--white)', marginBottom: '8px' }}>Join the Lumière Circle</h2>
          <p style={{ color: 'var(--gray-300)', marginBottom: '24px', maxWidth: '480px', margin: '0 auto 24px' }}>Receive exclusive previews, styling tips, and access to private sales.</p>
          <form className={styles.nlForm} onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder="Enter your email" className={styles.nlInput} />
            <button type="submit" className="btn btn-gold">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
}
