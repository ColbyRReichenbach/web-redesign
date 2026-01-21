'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { useCart } from '@/context/CartContext';

export default function GiftCardsPage() {
    const { addItem } = useCart();
    const [selectedAmount, setSelectedAmount] = useState(100);
    return (
        <div className="min-h-screen bg-[#FDFBF7]">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-6 overflow-hidden">
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block text-[#BFA078] font-bold tracking-[0.2em] text-xs uppercase mb-6"
                    >
                        Share the Serenity
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-serif text-[#4A4A4A] mb-8 leading-tight"
                    >
                        The Gift of <span className="italic text-[#BFA078]">Wellness</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed font-light"
                    >
                        Wellness doesn't need an occasion. It is an invitation to pause, to breathe, and to reconnect. Extend the feeling of restoration to those you care about most, offering them a sanctuary from the everyday.
                    </motion.p>
                </div>

                {/* Decorative Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-30">
                    <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#E5E5E5] blur-[100px]" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#F3EFE9] blur-[100px]" />
                </div>
            </section>

            {/* Gift Options */}
            <section className="px-6 pb-32">
                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Digital Gift Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="group relative bg-white rounded-2xl p-10 shadow-sm border border-[#F0EAE0] hover:shadow-xl hover:-translate-y-1 transition-all duration-500 overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Gift className="w-32 h-32 text-[#BFA078]" />
                        </div>

                        <div className="relative z-10 flex flex-col h-full">
                            <div className="w-16 h-16 bg-[#FDFBF7] rounded-full flex items-center justify-center mb-8 group-hover:bg-[#BFA078] transition-colors duration-500">
                                <Gift className="w-8 h-8 text-[#BFA078] group-hover:text-white transition-colors duration-500" />
                            </div>

                            <h3 className="text-3xl font-serif text-[#4A4A4A] mb-4">Digital Gift Card</h3>
                            <p className="text-gray-500 mb-6 flex-grow leading-relaxed">
                                Instantly deliver a moment of peace. Perfect for last-minute gestures or sending love from afar. Delivered directly to their inbox.
                            </p>

                            {/* Amount Selector */}
                            <div className="flex gap-2 mb-6">
                                {[50, 100, 200].map((amount) => (
                                    <button
                                        key={amount}
                                        onClick={() => setSelectedAmount(amount)}
                                        className={`px-4 py-2 rounded-lg text-sm font-bold border transition-colors ${selectedAmount === amount ? 'bg-[#BFA078] text-white border-[#BFA078]' : 'bg-white text-gray-500 border-gray-200 hover:border-[#BFA078]'}`}
                                    >
                                        ${amount}
                                    </button>
                                ))}
                            </div>

                            <button
                                onClick={() => {
                                    addItem({
                                        type: 'gift-card',
                                        title: `$${selectedAmount} Digital Gift Card`,
                                        price: selectedAmount,
                                        data: { amount: selectedAmount }
                                    });
                                }}
                                className="inline-flex items-center gap-2 text-[#BFA078] font-bold tracking-widest text-sm uppercase hover:text-[#A88C66] transition-colors"
                            >
                                Add to Cart <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </motion.div>

                    {/* Physical Gift Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="group relative bg-white rounded-2xl p-10 shadow-sm border border-[#F0EAE0] hover:shadow-xl hover:-translate-y-1 transition-all duration-500 overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                            <MapPin className="w-32 h-32 text-[#4A4A4A]" />
                        </div>

                        <div className="relative z-10 flex flex-col h-full">
                            <div className="w-16 h-16 bg-[#F4F6F8] rounded-full flex items-center justify-center mb-8 group-hover:bg-[#4A4A4A] transition-colors duration-500">
                                <MapPin className="w-8 h-8 text-[#4A4A4A] group-hover:text-white transition-colors duration-500" />
                            </div>

                            <h3 className="text-3xl font-serif text-[#4A4A4A] mb-4">Purchase at Retreat</h3>
                            <p className="text-gray-500 mb-8 flex-grow leading-relaxed">
                                Visit us to pick up a beautifully packaged physical gift card. Add a tangible touch to your gesture and let our Retreat Hosts assist you in choosing the perfect experience.
                            </p>

                            <Link
                                href="/locations"
                                className="inline-flex items-center gap-2 text-[#4A4A4A] font-bold tracking-widest text-sm uppercase group-hover:text-black transition-colors"
                            >
                                Find Nearest Retreat <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>


        </div>
    );
}
