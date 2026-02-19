'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import styles from './page.module.css';

export default function CheckoutPage() {
    const { cart, cartTotal, clearCart } = useCart();
    const [step, setStep] = useState(1);
    const [shipping, setShipping] = useState({ firstName: '', lastName: '', email: '', address: '', city: '', state: '', zip: '', country: 'US' });
    const [orderPlaced, setOrderPlaced] = useState(false);

    const shippingCost = cartTotal > 500 ? 0 : 25;
    const tax = Math.round(cartTotal * 0.08);
    const total = cartTotal + shippingCost + tax;

    const handlePlaceOrder = () => {
        setOrderPlaced(true);
        clearCart();
    };

    if (cart.length === 0 && !orderPlaced) {
        return (
            <div className={`container ${styles.empty}`}>
                <h1>Your cart is empty</h1>
                <p>Add some beautiful pieces before checking out.</p>
                <Link href="/" className="btn btn-primary">Continue Shopping</Link>
            </div>
        );
    }

    if (orderPlaced) {
        return (
            <div className={`container ${styles.confirmation}`}>
                <div className={styles.checkmark}>✓</div>
                <h1>Thank You for Your Order!</h1>
                <p className={styles.orderNum}>Order #LUM-{Math.random().toString(36).substring(2, 8).toUpperCase()}</p>
                <p>We&apos;ve sent a confirmation email. Your exquisite pieces will arrive in 5-7 business days.</p>
                <Link href="/" className="btn btn-primary" style={{ marginTop: '24px' }}>Continue Shopping</Link>
            </div>
        );
    }

    return (
        <div className={`container ${styles.page}`}>
            {/* Progress Steps */}
            <div className={styles.steps}>
                {['Shipping', 'Payment', 'Review'].map((label, i) => (
                    <div key={label} className={`${styles.step} ${step >= i + 1 ? styles.stepActive : ''}`}>
                        <div className={styles.stepCircle}>{step > i + 1 ? '✓' : i + 1}</div>
                        <span>{label}</span>
                    </div>
                ))}
            </div>

            <div className={styles.layout}>
                {/* Form Column */}
                <div className={styles.formCol}>
                    {step === 1 && (
                        <div className={styles.formSection}>
                            <h2 className={styles.formTitle}>Shipping Information</h2>
                            <div className={styles.formRow}>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label className="form-label">First Name</label>
                                    <input className="form-input" value={shipping.firstName} onChange={e => setShipping({ ...shipping, firstName: e.target.value })} />
                                </div>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label className="form-label">Last Name</label>
                                    <input className="form-input" value={shipping.lastName} onChange={e => setShipping({ ...shipping, lastName: e.target.value })} />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Email</label>
                                <input type="email" className="form-input" value={shipping.email} onChange={e => setShipping({ ...shipping, email: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Address</label>
                                <input className="form-input" value={shipping.address} onChange={e => setShipping({ ...shipping, address: e.target.value })} />
                            </div>
                            <div className={styles.formRow}>
                                <div className="form-group" style={{ flex: 2 }}>
                                    <label className="form-label">City</label>
                                    <input className="form-input" value={shipping.city} onChange={e => setShipping({ ...shipping, city: e.target.value })} />
                                </div>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label className="form-label">State</label>
                                    <input className="form-input" value={shipping.state} onChange={e => setShipping({ ...shipping, state: e.target.value })} />
                                </div>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label className="form-label">ZIP Code</label>
                                    <input className="form-input" value={shipping.zip} onChange={e => setShipping({ ...shipping, zip: e.target.value })} />
                                </div>
                            </div>
                            <button className="btn btn-primary btn-lg btn-full" onClick={() => setStep(2)}>Continue to Payment</button>
                        </div>
                    )}

                    {step === 2 && (
                        <div className={styles.formSection}>
                            <h2 className={styles.formTitle}>Payment Method</h2>
                            <div className={styles.paymentOptions}>
                                <label className={styles.paymentOption}>
                                    <input type="radio" name="payment" defaultChecked /> <span>Credit / Debit Card</span>
                                    <div className={styles.cardIcons}>Visa • Mastercard • Amex</div>
                                </label>
                                <label className={styles.paymentOption}>
                                    <input type="radio" name="payment" /> <span>PayPal</span>
                                </label>
                                <label className={styles.paymentOption}>
                                    <input type="radio" name="payment" /> <span>Apple Pay / Google Pay</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Card Number</label>
                                <input className="form-input" placeholder="1234 5678 9012 3456" />
                            </div>
                            <div className={styles.formRow}>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label className="form-label">Expiry</label>
                                    <input className="form-input" placeholder="MM/YY" />
                                </div>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label className="form-label">CVC</label>
                                    <input className="form-input" placeholder="123" />
                                </div>
                            </div>
                            <div className={styles.btnRow}>
                                <button className="btn btn-outline" onClick={() => setStep(1)}>← Back</button>
                                <button className="btn btn-primary btn-lg" style={{ flex: 1 }} onClick={() => setStep(3)}>Review Order</button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className={styles.formSection}>
                            <h2 className={styles.formTitle}>Review Your Order</h2>
                            <div className={styles.reviewBox}>
                                <h4>Shipping To</h4>
                                <p>{shipping.firstName} {shipping.lastName}</p>
                                <p>{shipping.address}</p>
                                <p>{shipping.city}, {shipping.state} {shipping.zip}</p>
                                <button className={styles.editLink} onClick={() => setStep(1)}>Edit</button>
                            </div>
                            <div className={styles.reviewBox}>
                                <h4>Payment</h4>
                                <p>Credit Card ending in •••• 3456</p>
                                <button className={styles.editLink} onClick={() => setStep(2)}>Edit</button>
                            </div>
                            <div className={styles.reviewItems}>
                                {cart.map(item => (
                                    <div key={`${item.id}-${item.variantKey}`} className={styles.reviewItem}>
                                        <div className={styles.reviewImg}>{item.name.charAt(0)}</div>
                                        <div style={{ flex: 1 }}>
                                            <p style={{ fontWeight: 500 }}>{item.name}</p>
                                            <p style={{ fontSize: '13px', color: 'var(--gray-500)' }}>Qty: {item.quantity}</p>
                                        </div>
                                        <p style={{ fontWeight: 600 }}>${(item.price * item.quantity).toLocaleString()}</p>
                                    </div>
                                ))}
                            </div>
                            <div className={styles.btnRow}>
                                <button className="btn btn-outline" onClick={() => setStep(2)}>← Back</button>
                                <button className="btn btn-gold btn-lg" style={{ flex: 1 }} onClick={handlePlaceOrder}>Place Order — ${total.toLocaleString()}</button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Order Summary */}
                <aside className={styles.summary}>
                    <h3 className={styles.summaryTitle}>Order Summary</h3>
                    <div className={styles.summaryItems}>
                        {cart.map(item => (
                            <div key={`${item.id}-${item.variantKey}`} className={styles.summaryItem}>
                                <span>{item.name} × {item.quantity}</span>
                                <span>${(item.price * item.quantity).toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                    <div className={styles.summaryLine}><span>Subtotal</span><span>${cartTotal.toLocaleString()}</span></div>
                    <div className={styles.summaryLine}><span>Shipping</span><span>{shippingCost === 0 ? 'Free' : `$${shippingCost}`}</span></div>
                    <div className={styles.summaryLine}><span>Tax</span><span>${tax.toLocaleString()}</span></div>
                    <div className={styles.summaryTotal}><span>Total</span><span>${total.toLocaleString()}</span></div>
                    {cartTotal <= 500 && <p className={styles.freeShipNote}>Add ${(500 - cartTotal).toLocaleString()} more for free shipping!</p>}
                </aside>
            </div>
        </div>
    );
}
