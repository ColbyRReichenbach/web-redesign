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
        <div className={`min-h-screen transition-colors duration-700 bg-gl-bg text-gl-text`}>

            {/* Hero Section */}
            <header className="pt-40 pb-16 px-6 max-w-7xl mx-auto text-center luxury-reveal">
                {activeLocation && (
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gl-accent/10 text-gl-accent text-xs font-bold uppercase tracking-widest mb-8 stagger-item"
                    >
                        <Leaf className="w-3 h-3" />
                        Viewing Menu: {activeLocation.name}
                    </div>
                )}

                <h1
                    className={`text-5xl md:text-7xl mb-6 font-serif text-gl-charcoal stagger-item`}
                >
                    {activeTab === 'touch' ? 'The Art of Touch' : 'The Science of Tech'}
                </h1>
                <p className={`text-lg md:text-xl max-w-2xl mx-auto mb-12 font-serif text-gray-500 italic stagger-item`}>
                    {activeTab === 'touch'
                        ? 'Reconnect with yourself through our signature hands-on therapies.'
                        : 'Elevate your recovery with cutting-edge wellness technology.'}
                </p>

                {/* Dual Aesthetic Toggle */}
                {techServices.length > 0 && (
                    <div className="flex justify-center mb-12 stagger-item">
                        <div className="bg-white p-1.5 rounded-full border border-gray-100 flex gap-1 relative shadow-sm">
                            <motion.div
                                className={`absolute top-1.5 bottom-1.5 rounded-full z-0 transition-colors duration-500 ${activeTab === 'touch' ? 'bg-gl-accent' : 'bg-gl-charcoal'}`}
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
                                className={`relative z-10 px-8 py-3 rounded-full flex items-center gap-2 text-sm font-bold tracking-widest transition-colors duration-300 ${activeTab === 'touch' ? 'text-white' : 'text-gray-400 hover:text-gl-text'}`}
                            >
                                <Leaf className="w-4 h-4" />
                                TOUCH
                            </button>
                            <button
                                onClick={() => setActiveTab('tech')}
                                className={`relative z-10 px-8 py-3 rounded-full flex items-center gap-2 text-sm font-bold tracking-widest transition-colors duration-300 ${activeTab === 'tech' ? 'text-white' : 'text-gray-400 hover:text-gl-text'}`}
                            >
                                <Cpu className="w-4 h-4" />
                                TECH
                            </button>
                        </div>
                    </div>
                )}
            </header>

            {/* Service Grid */}
            <main className="px-6 pb-32 max-w-7xl mx-auto luxury-reveal">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {(activeTab === 'touch' ? touchServices : techServices).map((service) => (
                            <Link href={`/services/${service.slug}`} key={service.id} className="group cursor-pointer stagger-item">
                                <article className={`h-full p-8 rounded-2xl border transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-xl bg-white border-gray-100 group-hover:border-gl-accent/20`}>
                                    <div className={`w-12 h-12 mb-6 rounded-full flex items-center justify-center transition-colors bg-gl-bg text-gl-accent group-hover:bg-gl-accent group-hover:text-white`}>
                                        {activeTab === 'touch' ? <Leaf className="w-6 h-6" /> : <Cpu className="w-6 h-6" />}
                                    </div>

                                    <h3 className={`text-2xl mb-3 font-serif text-gl-charcoal`}>
                                        {service.title}
                                    </h3>

                                    <p className="text-gray-500 mb-6 line-clamp-2 text-sm leading-relaxed">
                                        {service.shortDescription}
                                    </p>

                                    <div className={`flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-gl-accent`}>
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
