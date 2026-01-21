'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

export const CartDrawer = () => {
    const { cart, isCartOpen, toggleCart, removeItem, total } = useCart();

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => toggleCart(false)}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full max-w-md bg-[#FDFBF7] shadow-2xl z-[101] flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white text-[#4A4A4A]">
                            <h2 className="text-xl font-serif italic">Your Cart</h2>
                            <button
                                onClick={() => toggleCart(false)}
                                className="p-2 hover:bg-gray-100 rounded-full transition-colors text-[#4A4A4A]/60 hover:text-[#4A4A4A]"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                                    <p className="text-lg font-serif italic mb-2">Your cart is empty</p>
                                    <p className="text-sm">Time to schedule some relaxation.</p>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <div key={item.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex gap-4">
                                        <div className="flex-1">
                                            <h4 className="font-bold text-[#2A2A2A] text-sm mb-1">{item.title}</h4>
                                            {item.type === 'service' && (
                                                <div className="text-xs text-gray-500 space-y-0.5">
                                                    <p>{item.data.locationName}</p>
                                                    <p className='font-medium text-[#BFA078]'>
                                                        {new Date(item.data.date).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })} • {item.data.time}
                                                    </p>
                                                </div>
                                            )}
                                            {/* Add Membership/Gift Card specifics here later */}
                                        </div>
                                        <div className="flex flex-col justify-between items-end">
                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="text-gray-300 hover:text-red-400 transition-colors p-1"
                                                title="Remove Item"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                            <span className="font-bold text-[#2A2A2A] text-sm">${item.price}</span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {cart.length > 0 && (
                            <div className="p-6 bg-white border-t border-gray-100">
                                <div className="flex justify-between items-end mb-6">
                                    <span className="text-sm font-bold uppercase tracking-widest text-gray-400">Total</span>
                                    <span className="text-2xl font-serif text-[#2A2A2A]">${total}</span>
                                </div>
                                <button
                                    onClick={() => {
                                        toggleCart(false);
                                        // Use window.location.href or imported Link for navigation if useRouter isn't available, 
                                        // but since this is a client component, we'll assume the user likely wants a direct link or router push.
                                        // Ideally we use useRouter, but let's add it if missing or just use Link wrapping depending on structure.
                                        // Looking at file, imports don't have useRouter. Let's add it.
                                    }}
                                    className="w-full"
                                >
                                    <Link href="/checkout" className="w-full bg-[#BFA078] hover:bg-[#A88C66] text-white py-4 rounded-xl font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#BFA078]/20">
                                        <span>Checkout</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
