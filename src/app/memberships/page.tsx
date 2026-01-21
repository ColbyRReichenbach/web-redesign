'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Sparkles, Heart } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

// Membership Data based on 'Truths' doc
const MEMBERSHIP_TIERS = [
    {
        id: 'essential',
        name: 'Essential',
        tagline: 'Maintenance & Care',
        price: 79.99, // Placeholder
        color: 'text-[#BFA078]',
        bg: 'bg-[#FDFBF7]',
        border: 'border-[#BFA078]/20',
        button: 'bg-[#BFA078] text-white hover:bg-[#A88B60]',
        features: [
            '(1) 60-Minute Massage or Facial per month',
            'Member rates for additional services',
            'Unused credits rollover',
            '10% Off Retail Products'
        ],
        icon: <Heart className="w-6 h-6" />
    },
    {
        id: 'limitless',
        name: 'Limitless',
        tagline: 'Recovery & Bio-Hacking',
        price: 99.99, // Placeholder
        color: 'text-[#38BDF8]',
        bg: 'bg-[#F0F9FF]',
        border: 'border-[#38BDF8]/20',
        button: 'bg-[#38BDF8] text-white hover:bg-[#0284C7]',
        features: [
            'Unlimited Wellness Tech Access',
            'Cryotherapy, Infrared Sauna, Red Light & more',
            'Daily usage allowed',
            'Priority Tech Booking'
        ],
        icon: <Sparkles className="w-6 h-6" />
    },
    {
        id: 'complete',
        name: 'Complete',
        tagline: 'Total Holistic Wellness',
        price: 149.99, // Placeholder
        color: 'text-[#D4AF37]', // Gold
        bg: 'bg-[#1E293B]', // Dark Slate
        isDark: true,
        border: 'border-[#D4AF37]/50',
        button: 'bg-gradient-to-r from-[#D4AF37] to-[#FCD34D] text-[#1E293B] hover:brightness-110',
        features: [
            'Includes EVERYTHING in Essential',
            'Includes EVERYTHING in Limitless',
            'The Ultimate Retreat Experience',
            'Exclusive Member Events'
        ],
        icon: <Star className="w-6 h-6" />
    }
];

import { Header } from '@/components/organisms/Header';


export default function MembershipsPage() {
    const { addItem } = useCart();
    return (
        <div className="min-h-screen bg-[#FDFBF7] text-[#4A4A4A]">
            {/* Hero Section */}
            <div className="relative pt-40 pb-24 px-6 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000"
                        alt="Background"
                        className="w-full h-full object-cover opacity-10"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#FDFBF7]/80 to-[#FDFBF7]" />
                </div>

                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-serif italic mb-6 text-[#2A2A2A]">Elevate Your Lifestyle</h1>
                        <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
                            Regular self-care isn't a luxury—it's essential. Choose the path that fits your wellness journey,
                            from hands-on therapy to cutting-edge recovery technology.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Pricing Grid */}
            <div className="max-w-7xl mx-auto px-6 pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {MEMBERSHIP_TIERS.map((tier, index) => (
                        <motion.div
                            key={tier.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative rounded-3xl p-8 border hover:shadow-xl transition-all duration-300 flex flex-col ${tier.bg} ${tier.border} ${tier.isDark ? 'text-white' : 'text-[#4A4A4A]'}`}
                        >
                            {/* Header */}
                            <div className="mb-8">
                                <div className={`inline-flex p-3 rounded-2xl mb-4 ${tier.isDark ? 'bg-white/10' : 'bg-white shadow-sm'} ${tier.color}`}>
                                    {tier.icon}
                                </div>
                                <h3 className="text-2xl font-serif font-bold mb-2">{tier.name}</h3>
                                <p className={`text-sm font-bold tracking-widest uppercase opacity-70`}>{tier.tagline}</p>
                            </div>

                            {/* Price */}
                            <div className="mb-8">
                                <span className="text-4xl font-bold">${Math.floor(tier.price)}</span>
                                <span className={`text-lg opacity-60`}>.99 / mo</span>
                            </div>

                            {/* Features */}
                            <div className="flex-grow space-y-4 mb-10">
                                {tier.features.map((feature, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <div className={`mt-1 p-0.5 rounded-full ${tier.isDark ? 'bg-green-400/20 text-green-400' : 'bg-green-100 text-green-700'}`}>
                                            <Check className="w-3 h-3" />
                                        </div>
                                        <span className={`text-sm ${tier.isDark ? 'text-gray-300' : 'text-gray-600'}`}>{feature}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Action */}
                            <button
                                onClick={() => {
                                    addItem({
                                        type: 'membership',
                                        title: `${tier.name} Membership`,
                                        price: tier.price,
                                        data: tier
                                    });
                                }}
                                className={`w-full py-4 rounded-full font-bold text-center tracking-widest uppercase text-xs transition-transform transform active:scale-95 ${tier.button}`}
                            >
                                Join {tier.name}
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* FAQ / Info Section */}
                <div className="mt-20 max-w-3xl mx-auto text-center">
                    <h2 className="text-2xl font-serif italic mb-6">Common Questions</h2>
                    <div className="space-y-6 text-left">
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <h4 className="font-bold text-[#2A2A2A] mb-2">Can I share my membership?</h4>
                            <p className="text-gray-600 text-sm">Yes! We offer a Family Add-On option that allows you to share your benefits with a household member for a discounted rate.</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <h4 className="font-bold text-[#2A2A2A] mb-2">What if I miss a month?</h4>
                            <p className="text-gray-600 text-sm">Don't worry. Your unused credits for Massage and Facial services rollover and remain valid as long as your membership is active.</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}
