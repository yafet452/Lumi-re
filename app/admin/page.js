'use client';
import { useState } from 'react';
import { products } from '@/lib/products';
import styles from './page.module.css';

const mockOrders = [
    { id: 'LUM-A3F2K1', customer: 'Sophie Laurent', total: 4250, status: 'Delivered', date: '2024-01-15' },
    { id: 'LUM-B7G4M2', customer: 'James Chen', total: 3600, status: 'Shipped', date: '2024-01-17' },
    { id: 'LUM-C1H8N3', customer: 'Amara Obi', total: 6400, status: 'Processing', date: '2024-01-18' },
    { id: 'LUM-D5J2P4', customer: 'Elena Rossi', total: 2100, status: 'Pending', date: '2024-01-19' },
];

export default function AdminPage() {
    const [activeTab, setActiveTab] = useState('dashboard');
    const stats = [
        { label: 'Revenue', value: '$48,250', change: '+12.5%' },
        { label: 'Orders', value: '124', change: '+8.2%' },
        { label: 'Customers', value: '89', change: '+15.3%' },
        { label: 'Avg Order', value: '$389', change: '+3.1%' },
    ];

    return (
        <div className={styles.page}>
            <div className={styles.layout}>
                <aside className={styles.sidebar}>
                    <h2 className={styles.sidebarLogo}>LUMIÈRE</h2>
                    <p className={styles.sidebarSub}>Admin</p>
                    <nav className={styles.sidebarNav}>
                        {['dashboard', 'products', 'orders'].map(tab => (
                            <button key={tab} className={`${styles.sidebarLink} ${activeTab === tab ? styles.sidebarActive : ''}`} onClick={() => setActiveTab(tab)}>
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </nav>
                </aside>

                <main className={styles.main}>
                    {activeTab === 'dashboard' && (
                        <>
                            <h1 className={styles.pageTitle}>Dashboard</h1>
                            <div className={styles.statsGrid}>
                                {stats.map(s => (
                                    <div key={s.label} className={styles.statCard}>
                                        <p className={styles.statLabel}>{s.label}</p>
                                        <p className={styles.statValue}>{s.value}</p>
                                        <p className={styles.statChange}>{s.change}</p>
                                    </div>
                                ))}
                            </div>
                            <h2 className={styles.sectionTitle}>Recent Orders</h2>
                            <table className={styles.table}>
                                <thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
                                <tbody>
                                    {mockOrders.map(o => (
                                        <tr key={o.id}>
                                            <td className={styles.orderId}>{o.id}</td><td>{o.customer}</td>
                                            <td>${o.total.toLocaleString()}</td>
                                            <td><span className={`${styles.status} ${styles['status' + o.status]}`}>{o.status}</span></td>
                                            <td>{o.date}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </>
                    )}

                    {activeTab === 'products' && (
                        <>
                            <h1 className={styles.pageTitle}>Products</h1>
                            <table className={styles.table}>
                                <thead><tr><th>Name</th><th>Collection</th><th>Price</th><th>Rating</th><th>Badge</th></tr></thead>
                                <tbody>
                                    {products.map(p => (
                                        <tr key={p.id}>
                                            <td className={styles.prodName}>{p.name}</td>
                                            <td style={{ textTransform: 'capitalize' }}>{p.collection}</td>
                                            <td>${p.price.toLocaleString()}</td>
                                            <td>★ {p.rating}</td>
                                            <td>{p.badge && <span className={`badge ${p.badge === 'Best Seller' ? 'badge-gold' : 'badge-new'}`}>{p.badge}</span>}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </>
                    )}

                    {activeTab === 'orders' && (
                        <>
                            <h1 className={styles.pageTitle}>Orders</h1>
                            <table className={styles.table}>
                                <thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
                                <tbody>
                                    {mockOrders.map(o => (
                                        <tr key={o.id}>
                                            <td className={styles.orderId}>{o.id}</td><td>{o.customer}</td>
                                            <td>${o.total.toLocaleString()}</td>
                                            <td><span className={`${styles.status} ${styles['status' + o.status]}`}>{o.status}</span></td>
                                            <td>{o.date}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </>
                    )}
                </main>
            </div>
        </div>
    );
}
