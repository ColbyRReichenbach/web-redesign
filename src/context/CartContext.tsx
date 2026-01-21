'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type CartItemType = 'service' | 'membership' | 'gift-card';

export interface ServiceItemData {
    serviceId: string;
    serviceName: string;
    date: Date;
    time: string;
    slotId: string;
    providerId?: string;
    providerName?: string;
    locationId: string;
    locationName: string;
}

export interface CartItem {
    id: string; // Unique ID for the cart item
    type: CartItemType;
    data: ServiceItemData | any; // Flexible for now, can be stricter later
    price: number;
    title: string;
    description?: string;
}

interface CartContextType {
    cart: CartItem[];
    isCartOpen: boolean;
    addItem: (item: Omit<CartItem, 'id'>) => void;
    removeItem: (id: string) => void;
    clearCart: () => void;
    toggleCart: (isOpen?: boolean) => void;
    total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('mh-cart');
        if (savedCart) {
            try {
                const parsed = JSON.parse(savedCart);
                // Re-hydrate dates for service items
                const rehydrated = parsed.map((item: CartItem) => {
                    if (item.type === 'service' && item.data.date) {
                        return {
                            ...item,
                            data: { ...item.data, date: new Date(item.data.date) }
                        };
                    }
                    return item;
                });
                setCart(rehydrated);
            } catch (e) {
                console.error('Failed to parse cart', e);
            }
        }
        setIsLoaded(true);
    }, []);

    // Save to localStorage on update
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('mh-cart', JSON.stringify(cart));
        }
    }, [cart, isLoaded]);

    const addItem = (item: Omit<CartItem, 'id'>) => {
        const newItem = { ...item, id: crypto.randomUUID() };
        setCart((prev) => [...prev, newItem]);
        setIsCartOpen(true); // Open cart when item is added
    };

    const removeItem = (id: string) => {
        setCart((prev) => prev.filter((item) => item.id !== id));
    };

    const clearCart = () => {
        setCart([]);
    };

    const toggleCart = (isOpen?: boolean) => {
        setIsCartOpen((prev) => isOpen ?? !prev);
    };

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    return (
        <CartContext.Provider
            value={{
                cart,
                isCartOpen,
                addItem,
                removeItem,
                clearCart,
                toggleCart,
                total,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
