'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Leaf, Cpu } from 'lucide-react';
import { services } from '@/data/services';

import { useLocation } from '@/context/LocationContext';

export default function ServicesHub() {
    const { activeLocation } = useLocation();
    const [activeTab, setActiveTab] = useState<'touch' | 'tech'>('touch');

    const availableServices = activeLocation
        ? services.filter(s => activeLocation.availableServiceIds.includes(s.id))
        : services;

    const touchServices = availableServices.filter((s) => s.aesthetic === 'warm');
    const techServices = availableServices.filter((s) => s.aesthetic === 'cool');



    // Reset to Touch tab if Tech is empty/not available at current location
    if (activeTab === 'tech' && techServices.length === 0) {
        setActiveTab('touch');
    }

    return (
        <div className={`min-h-screen transition-colors duration-700 ${activeTab === 'touch' ? 'bg-[#FDFBF7]' : 'bg-[#F4F6F8]'}`}>


            {/* Navigation Removed - Using Global Header */}

            {/* Hero Section */}
            <header className="pt-40 pb-16 px-6 max-w-7xl mx-auto text-center">

                {/* DEBUG OVERLAY */}
                {/* <div className="fixed top-20 right-0 bg-black/80 text-white p-4 text-xs z-50 max-w-sm overflow-auto max-h-96">
                    <p>Loc: {activeLocation?.name}</p>
                    <p>Type: {activeLocation?.locationType}</p>
                    <p>Tech Count: {techServices.length}</p>
                    <p>IDs: {activeLocation?.availableServiceIds.join(', ')}</p>
                </div> */}

                {activeLocation && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#BFA078]/10 text-[#BFA078] text-xs font-bold uppercase tracking-widest mb-8"
                    >
                        <Leaf className="w-3 h-3" />
                        Viewing Menu: {activeLocation.name}
                    </motion.div>
                )}

                <motion.h1
                    className={`text-5xl md:text-7xl mb-6 transition-colors duration-700 ${activeTab === 'touch' ? 'font-serif text-[#4A4A4A]' : 'font-sans font-bold text-[#1E293B]'}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {activeTab === 'touch' ? 'The Art of Touch' : 'The Science of Tech'}
                </motion.h1>
                <p className={`text-lg md:text-xl max-w-2xl mx-auto mb-12 transition-colors duration-700 ${activeTab === 'touch' ? 'font-serif text-[#8C8C8C] italic' : 'font-sans text-[#64748B]'}`}>
                    {activeTab === 'touch'
                        ? 'Reconnect with yourself through our signature hands-on therapies.'
                        : 'Elevate your recovery with cutting-edge wellness technology.'}
                </p>

                {/* Dual Aesthetic Toggle */}
                {techServices.length > 0 && (
                    <div className="flex justify-center mb-12">
                        <div className="bg-white/50 backdrop-blur-sm p-1.5 rounded-full border border-gray-200 flex gap-1 relative">
                            {/* Background Pill */}
                            <motion.div
                                className={`absolute top-1.5 bottom-1.5 rounded-full z-0 transition-colors duration-500 ${activeTab === 'touch' ? 'bg-[#BFA078]' : 'bg-[#1E293B]'}`}
                                layoutId="activeTabPill"
                                initial={false}
                                animate={{
                                    left: activeTab === 'touch' ? '6px' : '50%',
                                    right: activeTab === 'touch' ? '50%' : '6px',
                                    width: 'calc(50% - 9px)'
                                }}
                            />

                            <button
                                onClick={() => setActiveTab('touch')}
                                className={`relative z-10 px-8 py-3 rounded-full flex items-center gap-2 text-sm font-bold tracking-widest transition-colors duration-300 ${activeTab === 'touch' ? 'text-white' : 'text-[#64748B] hover:text-[#4A4A4A]'}`}
                            >
                                <Leaf className="w-4 h-4" />
                                TOUCH
                            </button>
                            <button
                                onClick={() => setActiveTab('tech')}
                                className={`relative z-10 px-8 py-3 rounded-full flex items-center gap-2 text-sm font-bold tracking-widest transition-colors duration-300 ${activeTab === 'tech' ? 'text-white' : 'text-[#64748B] hover:text-[#4A4A4A]'}`}
                            >
                                <Cpu className="w-4 h-4" />
                                TECH
                            </button>
                        </div>
                    </div>
                )}
            </header>

            {/* Service Grid */}
            <main className="px-6 pb-32 max-w-7xl mx-auto">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {(activeTab === 'touch' ? touchServices : techServices).map((service) => (
                            <Link href={`/services/${service.slug}`} key={service.id} className="group cursor-pointer">
                                <article className={`h-full p-8 rounded-2xl border transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl ${activeTab === 'touch' ? 'bg-white border-[#E5E5E5] group-hover:border-[#BFA078]/30' : 'bg-white border-blue-100 group-hover:border-blue-300'}`}>
                                    <div className={`w-12 h-12 mb-6 rounded-full flex items-center justify-center transition-colors ${activeTab === 'touch' ? 'bg-[#FDFBF7] text-[#BFA078] group-hover:bg-[#BFA078] group-hover:text-white' : 'bg-slate-100 text-[#38BDF8] group-hover:bg-[#38BDF8] group-hover:text-white'}`}>
                                        {activeTab === 'touch' ? <Leaf className="w-6 h-6" /> : <Cpu className="w-6 h-6" />}
                                    </div>

                                    <h3 className={`text-2xl mb-3 ${activeTab === 'touch' ? 'font-serif text-[#4A4A4A]' : 'font-sans font-bold text-[#1E293B]'}`}>
                                        {service.title}
                                    </h3>

                                    <p className="text-gray-500 mb-6 line-clamp-2">
                                        {service.shortDescription}
                                    </p>

                                    <div className={`flex items-center gap-2 text-xs font-bold tracking-widest uppercase ${activeTab === 'touch' ? 'text-[#BFA078]' : 'text-[#38BDF8]'}`}>
                                        Explore Treatment <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </article>
                            </Link>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </main>

        </div>
    );
}
