'use client';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import styles from './CartDrawer.module.css';

export default function CartDrawer() {
    const { cart, isOpen, setIsOpen, removeFromCart, updateQuantity, cartTotal } = useCart();

    if (!isOpen) return null;

    return (
        <>
            <div className="overlay" onClick={() => setIsOpen(false)} />
            <aside className={styles.drawer}>
                <div className={styles.header}>
                    <h3 className={styles.title}>Your Cart</h3>
                    <button className={styles.close} onClick={() => setIsOpen(false)} aria-label="Close">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                    </button>
                </div>

                {cart.length === 0 ? (
                    <div className={styles.empty}>
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--gray-300)" strokeWidth="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
                        <p>Your cart is empty</p>
                        <button className="btn btn-primary btn-sm" onClick={() => setIsOpen(false)}>Continue Shopping</button>
                    </div>
                ) : (
                    <>
                        <div className={styles.items}>
                            {cart.map(item => (
                                <div key={`${item.id}-${item.variantKey}`} className={styles.item}>
                                    <div className={styles.itemImage} style={{ background: 'var(--ivory)' }}>
                                        <div className={styles.imgPlaceholder}>{item.name.charAt(0)}</div>
                                    </div>
                                    <div className={styles.itemInfo}>
                                        <Link href={`/product/${item.slug}`} className={styles.itemName} onClick={() => setIsOpen(false)}>{item.name}</Link>
                                        {Object.entries(item.variants).length > 0 && (
                                            <p className={styles.itemVariants}>{Object.values(item.variants).join(' / ')}</p>
                                        )}
                                        <p className={styles.itemPrice}>${item.price.toLocaleString()}</p>
                                        <div className={styles.itemActions}>
                                            <div className={styles.qty}>
                                                <button onClick={() => updateQuantity(item.id, item.variantKey, item.quantity - 1)}>−</button>
                                                <span>{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, item.variantKey, item.quantity + 1)}>+</button>
                                            </div>
                                            <button className={styles.remove} onClick={() => removeFromCart(item.id, item.variantKey)}>Remove</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className={styles.footer}>
                            <div className={styles.subtotal}>
                                <span>Subtotal</span>
                                <span>${cartTotal.toLocaleString()}</span>
                            </div>
                            <p className={styles.shipping}>Shipping & taxes calculated at checkout</p>
                            <Link href="/checkout" className="btn btn-primary btn-full" onClick={() => setIsOpen(false)}>Checkout</Link>
                            <button className={styles.continueShopping} onClick={() => setIsOpen(false)}>Continue Shopping</button>
                        </div>
                    </>
                )}
            </aside>
        </>
    );
}
