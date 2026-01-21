'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LocationSelector } from '@/components/molecules/LocationSelector';
import { useLocation } from '@/context/LocationContext';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { ShoppingBag } from 'lucide-react';

export const Header: React.FC = () => {
    const pathname = usePathname();
    const isHome = pathname === '/';
    const [scrolled, setScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Handle scroll for navigation styling on Home page
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Determine visual state
    // Home: Transparent -> White on scroll
    // Others: Always White (or unified dark theme if we prefer, but White is safer for current content)
    const isTransparent = isHome && !scrolled;

    // Text colors
    const textColor = isTransparent ? 'text-white' : 'text-[#4A4A4A]';
    const logoClass = isTransparent ? 'contrast-0 brightness-200 grayscale' : '';
    const buttonClass = isTransparent
        ? 'bg-white text-[#BFA078] hover:bg-[#FDFBF7]'
        : 'bg-[#BFA078] text-white hover:bg-[#A88C66]';

    const navItems = [
        { label: 'Services', href: '/services' },
        { label: 'Locations', href: '/locations' },
        { label: 'Membership', href: '/memberships' },
        { label: 'Gift Cards', href: '/gift-cards' },
    ];

    const { activeLocation } = useLocation();
    const router = useRouter();
    const { toggleCart, cart } = useCart();

    const handleBookNow = () => {
        if (activeLocation) {
            router.push(`/locations/${activeLocation.slug}`);
        } else {
            router.push('/locations');
        }
        setIsMenuOpen(false);
    };

    return (
        <>
            <nav className={`fixed top-0 w-full z-50 transition-all duration-500 px-6 md:px-12 py-4 ${!isTransparent ? 'bg-[#FDFBF7]/95 backdrop-blur-md shadow-sm' : 'bg-transparent py-6'}`}>
                <div className="max-w-7xl mx-auto flex justify-between items-center">

                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 cursor-pointer">
                        <img
                            src="https://www.heightswellnessretreat.com/images/brand/logo-combined-vertical.2506101156030.svg"
                            alt="Massage Heights Logo"
                            className={`transition-all duration-500 h-10 ${!isTransparent ? 'h-10' : 'h-14'} ${logoClass}`}
                        />
                    </Link>

                    {/* Desktop Nav */}
                    <div className={`hidden md:flex items-center gap-6 text-[11px] uppercase tracking-[0.2em] font-medium ${textColor}`}>
                        {navItems.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="relative group py-2 hover:opacity-70 transition-opacity"
                            >
                                {item.label}
                                <span className={`absolute bottom-0 left-0 w-0 h-[1px] bg-current transition-all duration-500 group-hover:w-full`} />
                            </Link>
                        ))}

                        <LocationSelector />

                        <button
                            onClick={() => toggleCart()}
                            className={`relative p-2 hover:opacity-70 transition-opacity ${textColor}`}
                        >
                            <ShoppingBag className="w-5 h-5" />
                            {cart.length > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#BFA078] text-[10px] font-bold text-white">
                                    {cart.length}
                                </span>
                            )}
                        </button>

                        <button
                            onClick={handleBookNow}
                            className={`px-8 py-3 rounded-full transition-colors duration-500 text-[11px] font-bold uppercase tracking-[0.1em] ${buttonClass}`}
                        >
                            Book Now
                        </button>
                    </div>

                    {/* Mobile Toggle */}
                    <button className={`md:hidden ${textColor}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 bg-[#FDFBF7] z-40 flex flex-col items-center justify-center gap-8 md:hidden"
                    >
                        {navItems.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="text-2xl font-serif italic text-[#4A4A4A]"
                            >
                                {item.label}
                            </Link>
                        ))}
                        <button
                            onClick={handleBookNow}
                            className="bg-[#BFA078] text-white px-12 py-4 rounded-full mt-4 font-bold uppercase tracking-widest text-xs"
                        >
                            Book Now
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
