'use client';

import React, { useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import Link from 'next/link';
import { services } from '@/data/services'; // Ensure this path is correct
import { ArrowLeft, Check, Sparkles, Clock, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { BookingModal } from '@/components/organisms/BookingModal';

export default function ServiceDetailPage() {
    const params = useParams();
    const slug = params?.slug as string;
    const service = services.find((s) => s.slug === slug);

    if (!service) {
        notFound();
    }

    const isTouch = service.aesthetic === 'warm';

    // Aesthetic Themes
    const theme = {
        bg: isTouch ? 'bg-[#FDFBF7]' : 'bg-[#0F172A]',
        text: isTouch ? 'text-[#4A4A4A]' : 'text-slate-200',
        accent: isTouch ? 'text-[#BFA078]' : 'text-[#38BDF8]',
        button: isTouch ? 'bg-[#BFA078] hover:bg-[#A88B60]' : 'bg-[#38BDF8] hover:bg-[#0EA5E9]',
        buttonText: isTouch ? 'text-white' : 'text-[#0F172A]',
        fontHead: isTouch ? 'font-serif' : 'font-sans font-bold tracking-tight',
        fontBody: isTouch ? 'font-sans' : 'font-sans',
        card: isTouch ? 'bg-white border-[#E5E5E5]' : 'bg-[#1E293B] border-slate-700',
    };

    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

    return (
        <div className={`min-h-screen ${theme.bg} ${theme.text} transition-colors duration-500`}>
            {/* Navigation (Transparent) */}
            <nav className="absolute w-full z-[40] top-28 px-6 py-4 flex justify-between items-center bg-transparent">
                <Link
                    href="/services"
                    className={`group flex items-center gap-2 text-sm font-bold tracking-widest uppercase transition-opacity hover:opacity-70 ${isTouch ? 'text-[#4A4A4A]' : 'text-white'}`}
                >
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                    Back to Menu
                </Link>
            </nav>

            <main className="pt-32 pb-20 px-6 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Left Column: Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Category Label */}
                    <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6 border ${isTouch ? 'border-[#BFA078] text-[#BFA078]' : 'border-[#38BDF8] text-[#38BDF8]'}`}>
                        {service.category === 'tech' ? 'Wellness Tech' : 'Touch Therapy'}
                    </span>

                    <h1 className={`text-5xl md:text-7xl mb-6 ${theme.fontHead}`}>
                        {service.title}
                    </h1>

                    <p className={`text-lg md:text-xl mb-10 leading-relaxed opacity-80 ${theme.fontBody}`}>
                        {service.fullDescription}
                    </p>

                    {/* Benefits Grid */}
                    <div className="grid grid-cols-1 gap-4 mb-12">
                        {service.benefits.map((benefit, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <div className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${isTouch ? 'bg-[#BFA078]/20 text-[#BFA078]' : 'bg-[#38BDF8]/20 text-[#38BDF8]'}`}>
                                    <Check className="w-4 h-4" />
                                </div>
                                <span className="text-lg">{benefit}</span>
                            </div>
                        ))}
                    </div>

                    {/* CTA Area */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button
                            onClick={() => setIsBookingModalOpen(true)}
                            className={`px-8 py-4 rounded-full text-sm font-bold tracking-widest uppercase text-center transition-colors ${theme.button} ${theme.buttonText}`}
                        >
                            Book This Treatment
                        </button>
                        <button className={`px-8 py-4 rounded-full text-sm font-bold tracking-widest uppercase border transition-colors ${isTouch ? 'border-[#4A4A4A] text-[#4A4A4A] hover:bg-[#4A4A4A] hover:text-white' : 'border-white text-white hover:bg-white hover:text-[#0F172A]'}`}>
                            View Pricing
                        </button>
                    </div>
                </motion.div>

                {/* Right Column: Visual Mockup / "Card" */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="relative"
                >
                    {/* Decorative Elements */}
                    <div className={`absolute -inset-4 rounded-3xl opacity-20 blur-2xl ${isTouch ? 'bg-[#BFA078]' : 'bg-[#38BDF8]'}`} />

                    <div className={`relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl ${theme.card} flex flex-col items-center justify-center p-12 text-center`}>
                        {/* Icon Placeholder */}
                        <div className={`w-24 h-24 mb-8 rounded-full flex items-center justify-center ${isTouch ? 'bg-[#FDFBF7] text-[#BFA078]' : 'bg-[#0F172A] text-[#38BDF8]'}`}>
                            <Sparkles className="w-10 h-10" />
                        </div>

                        <h3 className={`text-2xl mb-4 ${theme.fontHead}`}>Experience {service.title}</h3>
                        <p className="opacity-60 text-sm mb-8">
                            {isTouch ? 'Prepare for deep relaxation and renewal.' : 'Advanced recovery technology.'}
                        </p>

                        {/* Mock Info Grid */}
                        <div className={`w-full grid grid-cols-2 gap-4 text-left p-6 rounded-xl ${isTouch ? 'bg-[#FDFBF7]' : 'bg-[#0F172A]'}`}>
                            <div>
                                <div className="flex items-center gap-2 mb-1 opacity-50 text-xs uppercase tracking-wider">
                                    <Clock className="w-3 h-3" /> Duration
                                </div>
                                <div className="font-bold">60 / 90 Min</div>
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-1 opacity-50 text-xs uppercase tracking-wider">
                                    <Calendar className="w-3 h-3" /> Availability
                                </div>
                                <div className="font-bold">Daily</div>
                            </div>
                        </div>
                    </div>
                </motion.div>

            </main>

            {/* Booking Modal */}
            <BookingModal
                isOpen={isBookingModalOpen}
                onClose={() => setIsBookingModalOpen(false)}
                service={service}
                centerId="dcd7f20e-c6ab-412b-827f-0d3fd3b49fc9" // Defaulting to Mock Center ID
            />
        </div>
    );
}
