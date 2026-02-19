'use client';
import { createContext, useContext, useReducer, useEffect, useState } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
    switch (action.type) {
        case 'ADD': {
            const existing = state.find(item => item.id === action.payload.id && item.variantKey === action.payload.variantKey);
            if (existing) {
                return state.map(item =>
                    item.id === action.payload.id && item.variantKey === action.payload.variantKey
                        ? { ...item, quantity: item.quantity + action.payload.quantity }
                        : item
                );
            }
            return [...state, { ...action.payload, quantity: action.payload.quantity || 1 }];
        }
        case 'REMOVE':
            return state.filter(item => !(item.id === action.payload.id && item.variantKey === action.payload.variantKey));
        case 'UPDATE_QTY':
            return state.map(item =>
                item.id === action.payload.id && item.variantKey === action.payload.variantKey
                    ? { ...item, quantity: Math.max(1, action.payload.quantity) }
                    : item
            );
        case 'CLEAR':
            return [];
        case 'HYDRATE':
            return action.payload;
        default:
            return state;
    }
};

export function CartProvider({ children }) {
    const [cart, dispatch] = useReducer(cartReducer, []);
    const [isOpen, setIsOpen] = useState(false);
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('lumiere-cart');
        if (saved) {
            try { dispatch({ type: 'HYDRATE', payload: JSON.parse(saved) }); } catch { }
        }
        setHydrated(true);
    }, []);

    useEffect(() => {
        if (hydrated) {
            localStorage.setItem('lumiere-cart', JSON.stringify(cart));
        }
    }, [cart, hydrated]);

    const addToCart = (product, variants = {}, quantity = 1) => {
        const variantKey = Object.values(variants).join('-') || 'default';
        dispatch({
            type: 'ADD',
            payload: {
                id: product.id,
                variantKey,
                name: product.name,
                price: product.price,
                image: product.images[0],
                variants,
                quantity,
                slug: product.slug,
            },
        });
        setIsOpen(true);
    };

    const removeFromCart = (id, variantKey) => dispatch({ type: 'REMOVE', payload: { id, variantKey } });
    const updateQuantity = (id, variantKey, quantity) => dispatch({ type: 'UPDATE_QTY', payload: { id, variantKey, quantity } });
    const clearCart = () => dispatch({ type: 'CLEAR' });
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal, isOpen, setIsOpen }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used within a CartProvider');
    return ctx;
}
