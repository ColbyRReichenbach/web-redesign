'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { Header } from '@/components/organisms/Header';
import { MockCheckoutForm } from '@/components/organisms/MockCheckoutForm';
import { ShieldCheck, ChevronLeft, CheckCircle2, Home } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { zenoti } from '@/lib/zenoti';

export default function CheckoutPage() {
    const { cart, total, clearCart } = useCart();
    const router = useRouter();
    const [checkoutStatus, setCheckoutStatus] = useState<'idle' | 'processing' | 'success'>('idle');
    const [orderId, setOrderId] = useState<string>('');

    const handleComplete = async () => {
        setCheckoutStatus('processing');

        // Prepare booking payload from Cart
        // Note: Real implementation would need to handle multiple items/services
        const bookingPayload = {
            items: cart.map(item => ({
                id: item.id,
                serviceId: item.data?.serviceId,
                startTime: item.data?.time, // Needs full ISO in backend potentially
                date: item.data?.date,
                providerId: item.data?.provider?.id
            })),
            totalAmount: total
        };

        const result = await zenoti.createBooking(bookingPayload);

        if (result.success) {
            setOrderId(result.orderId || 'MH-88219'); // Use returned ID or fallback
            clearCart();
            setCheckoutStatus('success');
            window.scrollTo(0, 0);
        } else {
            console.error(result.error);
            setCheckoutStatus('idle'); // Or error state
            alert('Booking failed. Please try again.');
        }
    };

    // Success View
    if (checkoutStatus === 'success') {
        return (
            <div className="min-h-screen bg-[#FDFBF7] text-[#4A4A4A] flex flex-col">
                <Header />
                <main className="flex-1 flex items-center justify-center px-6 py-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="max-w-xl w-full text-center"
                    >
                        <div className="w-24 h-24 bg-[#BFA078]/10 rounded-full flex items-center justify-center mx-auto mb-8 text-[#BFA078]">
                            <CheckCircle2 className="w-12 h-12" />
                        </div>

                        <h1 className="text-4xl md:text-5xl font-serif italic text-[#2A2A2A] mb-4">It is done.</h1>
                        <p className="text-lg text-gray-500 mb-8">Your sanctuary awaits.</p>

                        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm mb-10 text-left">
                            <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Order Number</span>
                                <span className="font-mono font-bold text-[#2A2A2A]">{orderId}</span>
                            </div>

                            <p className="text-gray-600 leading-relaxed text-sm">
                                Sent receipt to email <strong>colbyrreichenabch@gmail.com</strong>. Please feel free to reach out with any questions.
                            </p>
                        </div>

                        <Link
                            href="/"
                            className="bg-[#2A2A2A] text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-black transition-all inline-flex items-center gap-2 shadow-lg shadow-black/10"
                        >
                            <Home className="w-4 h-4" /> Return Home
                        </Link>
                    </motion.div>
                </main>
            </div>
        );
    }

    // Default / Empty State
    if (cart.length === 0) {
        return (
            <div className="min-h-screen bg-[#FDFBF7] text-[#4A4A4A]">
                <Header />
                <main className="max-w-7xl mx-auto px-6 py-40 text-center">
                    <h1 className="text-3xl font-serif italic mb-4">Your cart is empty</h1>
                    <Link href="/services" className="text-[#BFA078] hover:underline uppercase tracking-widest text-sm font-bold">
                        Browse Services
                    </Link>
                </main>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FDFBF7] text-[#4A4A4A]">
            <Header />

            <main className="max-w-7xl mx-auto px-6 pt-40 pb-20">
                {/* Back Link */}
                <div className="mb-12">
                    <Link
                        href="/services"
                        className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#BFA078] hover:translate-x-[-4px] transition-transform inline-flex"
                    >
                        <ChevronLeft className="w-4 h-4" /> Continue Browsing
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* Left: Form */}
                    <div className="lg:col-span-7">
                        <header className="mb-12">
                            <h1 className="text-4xl md:text-5xl font-serif italic text-[#2A2A2A] mb-6">Complete Your Retreat</h1>
                            <div className="flex items-center gap-2 text-sm text-gray-500 bg-white inline-flex px-4 py-2 rounded-full border border-gray-100 shadow-sm">
                                <ShieldCheck className="w-4 h-4 text-[#BFA078]" />
                                <span>Checkout is mock secure and encrypted.</span>
                            </div>
                        </header>

                        <MockCheckoutForm onComplete={handleComplete} />
                    </div>

                    {/* Right: Order Summary (from Cart) */}
                    <div className="lg:col-span-5">
                        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-black/5 sticky top-32">
                            <h2 className="text-2xl font-serif italic mb-8">Order Summary</h2>

                            <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                {cart.map((item) => (
                                    <div key={item.id} className="flex gap-4 py-4 border-b border-gray-50 last:border-0">
                                        <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                            {/* Ideally display actual service image if available in item data */}
                                            <div className="w-full h-full bg-[#BFA078]/10 flex items-center justify-center text-[#BFA078] font-serif italic">
                                                MH
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-bold text-[#2A2A2A] text-sm mb-1">{item.title}</h4>
                                            {item.type === 'service' && (
                                                <p className="text-xs text-gray-500 mb-1">
                                                    {new Date(item.data.date).toLocaleDateString()} • {item.data.time}
                                                </p>
                                            )}
                                            <p className="text-xs text-gray-400">{item.data.locationName}</p>
                                        </div>
                                        <div className="text-sm font-bold">${item.price}</div>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-3 pt-6 border-t border-gray-100">
                                <div className="flex justify-between text-sm text-gray-500">
                                    <span>Subtotal</span>
                                    <span>${total}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-500">
                                    <span>Taxes (Est.)</span>
                                    <span>$0.00</span>
                                </div>
                                <div className="flex justify-between text-lg font-bold text-[#2A2A2A] pt-4 border-t border-gray-100 mt-4">
                                    <span>Total Due</span>
                                    <span>${total}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
