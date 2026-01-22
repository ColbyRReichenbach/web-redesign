'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Sparkles, Clock, Calendar } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Service } from '@/data/services';

interface ServiceModalProps {
    isOpen: boolean;
    onClose: () => void;
    service: Service | null;
    locationSlug?: string; // Optional: context for booking
    isAvailableAtLocation?: boolean;
    onBook?: () => void;
}

export default function ServiceModal({ isOpen, onClose, service, locationSlug, isAvailableAtLocation = true, onBook }: ServiceModalProps) {
    if (!service) return null;

    const isTouch = service.aesthetic === 'warm';

    // Aesthetic Themes (Same as ServiceDetailPage)
    const theme = {
        bg: isTouch ? 'bg-[#FDFBF7]' : 'bg-[#0F172A]',
        text: isTouch ? 'text-[#4A4A4A]' : 'text-slate-200',
        button: isTouch ? 'bg-[#BFA078] hover:bg-[#A88B60]' : 'bg-[#38BDF8] hover:bg-[#0EA5E9]',
        buttonText: isTouch ? 'text-white' : 'text-[#0F172A]',
        fontHead: isTouch ? 'font-serif' : 'font-sans font-bold tracking-tight',
        fontBody: isTouch ? 'font-sans' : 'font-sans',
        iconBg: isTouch ? 'bg-[#BFA078]/20 text-[#BFA078]' : 'bg-[#38BDF8]/20 text-[#38BDF8]',
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] overflow-y-auto flex items-center justify-center p-4 md:p-8"
                    >
                        {/* Modal Content */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className={`relative w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl ${theme.bg} ${theme.text}`}
                        >
                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className={`absolute top-6 right-6 p-2 rounded-full z-10 transition-colors ${isTouch ? 'bg-white/50 hover:bg-white text-[#4A4A4A]' : 'bg-white/10 hover:bg-white/20 text-white'}`}
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <div className="grid grid-cols-1 lg:grid-cols-2">
                                {/* Left Col: Content */}
                                <div className="p-8 md:p-12 order-2 lg:order-1">
                                    <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6 border ${isTouch ? 'border-[#BFA078] text-[#BFA078]' : 'border-[#38BDF8] text-[#38BDF8]'}`}>
                                        {service.category === 'tech' ? 'Wellness Tech' : 'Touch Therapy'}
                                    </span>

                                    <h2 className={`text-4xl md:text-5xl mb-6 ${theme.fontHead}`}>{service.title}</h2>
                                    <p className={`text-lg mb-8 leading-relaxed opacity-80 ${theme.fontBody}`}>{service.fullDescription}</p>

                                    <div className="space-y-4 mb-10">
                                        {service.benefits.map((benefit, i) => (
                                            <div key={i} className="flex items-start gap-4">
                                                <div className={`mt-1 w-5 h-5 rounded-full flex items-center justify-center ${theme.iconBg}`}>
                                                    <Check className="w-3 h-3" />
                                                </div>
                                                <span className="opacity-90">{benefit}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex gap-4">
                                        {/* Context-Aware Booking Button */}
                                        {locationSlug ? (
                                            isAvailableAtLocation ? (
                                                <button
                                                    onClick={() => {
                                                        if (onBook) {
                                                            onBook();
                                                            // We might want to keep it open or close it? 
                                                            // Usually booking modal takes over, so verify logic.
                                                            // onClose(); // Let parent handle closing if needed, or close here. 
                                                            // In location page: handleBookService calls setBookingService and setSelectedService(null).
                                                            // So parent closes it. Perfect.
                                                        }
                                                    }}
                                                    className={`flex-1 px-8 py-4 rounded-full text-sm font-bold tracking-widest uppercase transition-colors ${theme.button} ${theme.buttonText}`}
                                                >
                                                    Book Now
                                                </button>
                                            ) : (
                                                <div className="flex-1 flex flex-col gap-2">
                                                    <div className="px-6 py-3 rounded-full border border-red-200 bg-red-50 text-red-800 text-xs font-bold uppercase tracking-widest text-center">
                                                        Not Available at this Location
                                                    </div>
                                                    <Link
                                                        href={`/locations?service=${service.slug}`} // Redirect to locator with filter
                                                        className={`px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase text-center border transition-colors ${theme.buttonText} border-current opacity-60 hover:opacity-100`}
                                                    >
                                                        Find Nearest Location
                                                    </Link>
                                                </div>
                                            )
                                        ) : (
                                            <Link href="/locations" className={`flex-1 px-8 py-4 rounded-full text-sm font-bold tracking-widest uppercase text-center transition-colors ${theme.button} ${theme.buttonText}`}>
                                                Select Location
                                            </Link>
                                        )}
                                    </div>
                                </div>

                                {/* Right Col: Visuals */}
                                <div className={`relative h-64 lg:h-auto order-1 lg:order-2 overflow-hidden ${isTouch ? 'bg-stone-50' : 'bg-[#1E293B]'}`}>
                                    {/* Image with overlay */}
                                    <div className="absolute inset-0">
                                        <Image
                                            src={service.image}
                                            alt={service.title}
                                            fill
                                            className="object-cover transition-transform duration-700 hover:scale-105"
                                        />
                                        <div className={`absolute inset-0 opacity-20 ${isTouch ? 'bg-[#BFA078] mix-blend-color' : 'bg-[#38BDF8] mix-blend-overlay'}`} />
                                    </div>

                                    {/* Duration / Daily Badge (Glass Card Style) */}
                                    <div className={`absolute bottom-6 left-6 right-6 p-4 rounded-xl backdrop-blur-md border flex justify-between items-center shadow-lg ${isTouch ? 'bg-white/80 border-white/40 shadow-[#BFA078]/10' : 'bg-[#0F172A]/80 border-white/10 shadow-[#38BDF8]/10'}`}>
                                        <div className="flex flex-col">
                                            <span className={`text-[10px] font-bold uppercase tracking-wider mb-0.5 ${isTouch ? 'text-[#BFA078]' : 'text-[#38BDF8]'}`}>Duration</span>
                                            <span className={`text-xs font-bold ${isTouch ? 'text-[#4A4A4A]' : 'text-white'}`}>60 / 90 Min</span>
                                        </div>
                                        <div className={`w-px h-8 ${isTouch ? 'bg-[#BFA078]/20' : 'bg-white/10'}`} />
                                        <div className="flex flex-col text-right">
                                            <span className={`text-[10px] font-bold uppercase tracking-wider mb-0.5 ${isTouch ? 'text-[#BFA078]' : 'text-[#38BDF8]'}`}>Availability</span>
                                            <span className={`text-xs font-bold ${isTouch ? 'text-[#4A4A4A]' : 'text-white'}`}>Daily</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
