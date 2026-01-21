'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { mockLocations } from '@/data/mockLocations';
import {
    Menu, X, Compass, Wind, Sparkles,
    MapPin, ArrowRight, Instagram,
    Facebook, Mail, Phone
} from 'lucide-react';

const HeroLanding = () => {
    const router = useRouter();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = () => {
        // Simple mock search logic
        const found = mockLocations.find(l =>
            l.slug.includes(searchQuery.toLowerCase()) ||
            l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            l.address.zip.includes(searchQuery)
        );

        if (found) {
            router.push(`/locations/${found.slug}`);
        } else {
            // In a real app, this would show a nice toast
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

    const fadeUp: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    return (
        <div className="min-h-screen bg-[#FDFBF7] text-[#4A4A4A] selection:bg-[#BFA078] selection:text-white font-sans overflow-x-hidden">

            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <motion.div
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 2.5, ease: "easeOut" }}
                        className="w-full h-full"
                    >
                        {/* Using a high-quality spa/nature image that fits the "Natural Luxury" vibe */}
                        <img
                            src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000"
                            className="w-full h-full object-cover brightness-[0.7]"
                            alt="Peaceful wellness retreat setting"
                        />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#FDFBF7]/20" />
                </div>

                <div className="relative z-10 text-center px-6">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="text-white text-[12px] uppercase tracking-[0.4em] mb-6 font-medium"
                    >
                        Reconnect with stillness
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 1.2 }}
                        className="text-white text-5xl md:text-8xl font-serif italic mb-10 leading-tight"
                    >
                        Elevate Your <br className="hidden md:block" /> Life.
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5, duration: 1 }}
                        className="flex flex-col items-center"
                    >
                        <div className="w-[1px] h-20 bg-white/60 animate-pulse" />
                    </motion.div>
                </div>
            </section>

            {/* Introduction */}
            <section id="experience" className="py-24 md:py-40 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.span
                        variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                        className="text-[#BFA078] text-[11px] uppercase tracking-[0.3em] font-bold block mb-8"
                    >
                        Our Philosophy
                    </motion.span>
                    <motion.h2
                        variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-serif leading-relaxed mb-12 text-[#2A2A2A]"
                    >
                        A sanctuary designed for radical rest. We believe true wellness is found in the <span className="italic text-[#BFA078]">uninterrupted moments</span> between nature and soul.
                    </motion.h2>
                    <motion.div
                        variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20"
                    >
                        <FeatureItem icon={<Wind />} title="Relax" desc="Therapeutic touch to melt away tension." />
                        <FeatureItem icon={<Compass />} title="Realign" desc="Personalized care to restore balance." />
                        <FeatureItem icon={<Sparkles />} title="Renew" desc="Advanced skincare for radiant health." />
                    </motion.div>
                </div>
            </section>

            {/* Featured Treatments */}
            <section className="bg-[#F4F1EE] py-32 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
                        <div className="max-w-2xl">
                            <h3 className="text-[11px] uppercase tracking-[0.4em] mb-6 opacity-60">The Menu</h3>
                            <h2 className="text-4xl md:text-6xl font-serif italic text-[#2A2A2A]">Curated Therapies</h2>
                        </div>
                        <button className="group flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] hover:text-[#BFA078] transition-colors">
                            Explore All Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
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
            <section id="retreats" className="py-40 bg-[#2A2A2A] text-white px-6 text-center">
                <div className="max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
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
                                className="bg-transparent border border-white/30 text-white placeholder-white/50 px-8 py-4 rounded-full w-full sm:w-64 focus:outline-none focus:border-[#BFA078] transition-colors"
                            />
                            <button
                                onClick={handleSearch}
                                className="bg-[#BFA078] text-white px-10 py-5 rounded-full hover:bg-[#A88C66] transition-all duration-300 shadow-xl shadow-black/20"
                            >
                                Find Location
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer id="contact" className="bg-[#FDFBF7] border-t border-[#EEE] py-20 px-6 text-[#4A4A4A]">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
                    <div className="md:col-span-2">
                        <img
                            src="https://www.heightswellnessretreat.com/images/brand/logo-combined-vertical.2506101156030.svg"
                            alt="Footer Logo"
                            className="h-16 mb-8 opacity-80"
                        />
                        <p className="max-w-sm mb-8 leading-relaxed opacity-70">
                            Evolving the art of massage into a complete wellness retreat.
                        </p>
                        <div className="flex gap-6">
                            <SocialIcon icon={<Instagram />} />
                            <SocialIcon icon={<Facebook />} />
                            <SocialIcon icon={<Mail />} />
                        </div>
                    </div>

                    <div>
                        <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold mb-8 text-[#BFA078]">Contact</h4>
                        <ul className="space-y-4 text-sm opacity-70">
                            <li className="flex items-center gap-3"><MapPin className="w-4 h-4" /> San Antonio, TX (HQ)</li>
                            <li className="flex items-center gap-3"><Phone className="w-4 h-4" /> (800) 555-0199</li>
                            <li className="flex items-center gap-3"><Mail className="w-4 h-4" /> info@massageheights.com</li>
                        </ul>
                    </div>
                </div>
            </footer>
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

const SocialIcon = ({ icon }: { icon: any }) => (
    <a href="#" className="w-10 h-10 rounded-full border border-[#EEE] flex items-center justify-center text-[#666] hover:bg-[#BFA078] hover:text-white hover:border-[#BFA078] transition-all duration-500">
        {React.cloneElement(icon, { size: 18, strokeWidth: 1.5 })}
    </a>
);

export default HeroLanding;
