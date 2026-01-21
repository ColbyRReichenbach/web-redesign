'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { mockLocations } from '@/data/mockLocations';
import {
    Menu, X, Compass, Wind, Sparkles,
    MapPin, ArrowRight
} from 'lucide-react';

const HeroLanding = () => {
    const router = useRouter();
    const [scrolled, setScrolled] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = () => {
        const found = mockLocations.find(l =>
            l.slug.includes(searchQuery.toLowerCase()) ||
            l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            l.address.zip.includes(searchQuery)
        );

        if (found) {
            router.push(`/locations/${found.slug}`);
        } else {
            alert("Location not found in mock data. Try 'Morristown' or 'Clemmons'.");
        }
    };

    // Handle scroll for navigation styling
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="min-h-screen bg-gl-bg text-gl-text selection:bg-gl-accent selection:text-white font-sans overflow-x-hidden">

            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden luxury-reveal">
                <div className="absolute inset-0 z-0">
                    <div className="w-full h-full parallax-bg">
                        {/* Using a high-quality spa/nature image that fits the "Natural Luxury" vibe */}
                        <img
                            src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000"
                            className="w-full h-[120%] object-cover brightness-[0.7]"
                            alt="Peaceful wellness retreat setting"
                        />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-gl-bg/20" />
                </div>

                <div className="relative z-10 text-center px-6">
                    <p
                        className="text-white text-[12px] uppercase tracking-[0.4em] mb-6 font-medium stagger-item"
                    >
                        Reconnect with stillness
                    </p>
                    <h1
                        className="text-white text-5xl md:text-8xl font-serif italic mb-10 leading-tight stagger-item"
                    >
                        Elevate Your <br className="hidden md:block" /> Life.
                    </h1>
                    <div
                        className="flex flex-col items-center stagger-item"
                    >
                        <div className="w-[1px] h-20 bg-white/60 animate-pulse" />
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section id="experience" className="py-24 md:py-40 px-6 luxury-reveal">
                <div className="max-w-4xl mx-auto text-center">
                    <span
                        className="text-gl-accent text-[11px] uppercase tracking-[0.3em] font-bold block mb-8 stagger-item"
                    >
                        Our Philosophy
                    </span>
                    <h2
                        className="text-3xl md:text-5xl font-serif leading-relaxed mb-12 text-gl-charcoal stagger-item"
                    >
                        A sanctuary designed for radical rest. We believe true wellness is found in the <span className="italic text-gl-accent">uninterrupted moments</span> between nature and soul.
                    </h2>
                    <div
                        className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20 stagger-item"
                    >
                        <FeatureItem icon={<Wind />} title="Relax" desc="Therapeutic touch to melt away tension." />
                        <FeatureItem icon={<Compass />} title="Realign" desc="Personalized care to restore balance." />
                        <FeatureItem icon={<Sparkles />} title="Renew" desc="Advanced skincare for radiant health." />
                    </div>
                </div>
            </section>

            {/* Featured Treatments */}
            <section className="bg-white/50 py-32 px-6 luxury-reveal gap-16">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6 stagger-item">
                        <div className="max-w-2xl">
                            <h3 className="text-[11px] uppercase tracking-[0.4em] mb-6 opacity-60">The Menu</h3>
                            <h2 className="text-4xl md:text-6xl font-serif italic text-gl-charcoal">Curated Therapies</h2>
                        </div>
                        <Link href="/services" className="group flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] hover:text-gl-accent transition-colors">
                            Explore All Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 stagger-item">
                        <SanctuaryCard
                            image="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800"
                            title="Hot Stone Massage"
                            desc="Smooth, heated stones melt away tension."
                        />
                        <SanctuaryCard
                            image="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800"
                            title="Revival Facial"
                            desc="Deep hydration for a radiant glow."
                        />
                        <SanctuaryCard
                            image="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800"
                            title="Couples Retreat"
                            desc="Shared relaxation in a private suite."
                        />
                    </div>
                </div>
            </section>

            {/* Location Locator Callout */}
            <section id="retreats" className="py-40 bg-gl-charcoal text-white px-6 text-center luxury-reveal">
                <div className="max-w-3xl mx-auto">
                    <div className="stagger-item">
                        <h2 className="text-4xl md:text-7xl font-serif italic mb-8">Begin Your Journey</h2>
                        <p className="text-lg text-white/70 mb-12 leading-relaxed">
                            Find your local retreat and escape into a world of calm.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                placeholder="Enter Zip or City (Try 'Morristown')"
                                className="bg-transparent border border-white/30 text-white placeholder-white/50 px-8 py-4 rounded-full w-full sm:w-64 focus:outline-none focus:border-gl-accent transition-colors"
                            />
                            <button
                                onClick={handleSearch}
                                className="bg-gl-accent text-white px-10 py-5 rounded-full hover:bg-opacity-90 transition-all duration-300 shadow-xl shadow-black/20"
                            >
                                Find Location
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

// --- Sub-components ---

const NavLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
    <a href={href} className="relative group py-2 hover:opacity-70 transition-opacity">
        {children}
        <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-current transition-all duration-500 group-hover:w-full" />
    </a>
);

const MobileNavLink = ({ href, children, onClick }: { href: string, children: React.ReactNode, onClick: () => void }) => (
    <a href={href} onClick={onClick} className="text-2xl font-serif italic text-[#4A4A4A]">
        {children}
    </a>
);

const FeatureItem = ({ icon, title, desc }: { icon: any, title: string, desc: string }) => (
    <div className="group text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white border border-[#EEE] mb-8 group-hover:scale-110 group-hover:bg-[#BFA078] group-hover:text-white transition-all duration-700 ease-out shadow-sm text-[#BFA078]">
            {React.cloneElement(icon, { strokeWidth: 1.2 })}
        </div>
        <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold mb-4 text-[#4A4A4A]">{title}</h4>
        <p className="text-[#666] text-sm leading-relaxed px-4">{desc}</p>
    </div>
);

const SanctuaryCard = ({ image, title, desc }: { image: string, title: string, desc: string }) => (
    <motion.div whileHover={{ y: -10 }} className="group relative cursor-pointer bg-white pb-6 shadow-sm hover:shadow-md transition-shadow">
        <div className="aspect-[4/3] overflow-hidden mb-6">
            <img src={image} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" alt={title} />
        </div>
        <div className="px-6">
            <h4 className="text-2xl font-serif italic mb-2 text-[#2A2A2A]">{title}</h4>
            <p className="text-sm text-[#666]">{desc}</p>
        </div>
    </motion.div>
);

export default HeroLanding;
