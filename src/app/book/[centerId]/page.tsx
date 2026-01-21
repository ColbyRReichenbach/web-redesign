'use client';

import React, { useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { services } from '@/data/services';
import { LOCATION_PRICING, SERVICE_CATEGORIES } from '@/lib/mockData';
import { CategorySidebar } from '@/components/organisms/CategorySidebar';
import { ServiceCard } from '@/components/molecules/ServiceCard';
import { BookingModal } from '@/components/organisms/BookingModal';
import { ArrowLeft, MapPin } from 'lucide-react';
import Link from 'next/link';
import { Header } from '@/components/organisms/Header';

export default function BookingEnginePage() {
    const params = useParams();
    const router = useRouter();
    const centerId = params?.centerId as string;

    // State
    const [activeCategory, setActiveCategory] = useState('massage');
    const [selectedService, setSelectedService] = useState<any | null>(null);

    // Filter Services based on Category
    const filteredServices = useMemo(() => {
        return services.filter(s => {
            if (activeCategory === 'massage') return s.category === 'massage';
            if (activeCategory === 'facial') return s.category === 'facial';
            if (activeCategory === 'tech') return s.category === 'tech';
            return false;
        });
    }, [activeCategory]);

    // Apply Location Pricing
    const locationServices = useMemo(() => {
        const pricingMap = LOCATION_PRICING[centerId] || LOCATION_PRICING['dcd7f20e-c6ab-412b-827f-0d3fd3b49fc9']; // Fallback to default

        return filteredServices.map(service => {
            const pricing = pricingMap[service.id];
            return {
                ...service,
                Price: pricing?.price || 0, // Fallback price
                Duration: pricing?.duration || 60,
                SalePrice: pricing?.salePrice,
            };
        });
    }, [filteredServices, centerId]);

    // Handle Booking
    const handleBook = (serviceId: string) => {
        const service = locationServices.find(s => s.id === serviceId);
        if (service) {
            setSelectedService(service);
        }
    };

    return (
        <div className="min-h-screen bg-[#FDFBF7]">
            {/* Header Override for Booking Context */}
            <div className="fixed top-0 w-full z-50 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#E5E5E5] px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/locations" className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-[#2A2A2A]">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-lg font-serif italic text-[#2A2A2A]">Book Appointment</h1>
                        <div className="flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-[#BFA078]">
                            <MapPin className="w-3 h-3" />
                            <span>Bulverde Crossing</span> {/* Mock Location Name */}
                        </div>
                    </div>
                </div>
            </div>

            <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">

                {/* Left Sidebar (Categories) */}
                <div className="hidden lg:block lg:col-span-3">
                    <CategorySidebar
                        activeCategory={activeCategory}
                        onSelect={setActiveCategory}
                    />
                </div>

                {/* Mobile Categories (Horizontal Scroll) */}
                <div className="lg:hidden col-span-1 border-b border-gray-100 pb-4 mb-4 overflow-x-auto">
                    <div className="flex gap-4 min-w-max px-2">
                        {SERVICE_CATEGORIES.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`px-6 py-2 rounded-full text-sm font-bold tracking-widest uppercase transition-colors ${activeCategory === cat.id
                                    ? 'bg-[#2A2A2A] text-white'
                                    : 'bg-white border border-gray-200 text-gray-500'
                                    }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Main Content (Services) */}
                <div className="lg:col-span-9">
                    <div className="mb-8">
                        <h2 className="text-3xl font-serif text-[#2A2A2A] mb-2">
                            {SERVICE_CATEGORIES.find(c => c.id === activeCategory)?.label}
                        </h2>
                        <p className="text-gray-500 text-lg">
                            Select a treatment to view availability.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <AnimatePresence mode="popLayout">
                            {locationServices.map((service, index) => (
                                <motion.div
                                    key={service.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3, delay: index * 0.05 }}
                                >
                                    <ServiceCard
                                        service={service as any} // Type assertion for compatibility
                                        isSelected={selectedService?.id === service.id}
                                        onToggle={() => handleBook(service.id)}
                                        variant="button"
                                    />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </main>

            {/* Booking Modal */}
            <BookingModal
                isOpen={!!selectedService}
                onClose={() => setSelectedService(null)}
                service={selectedService}
                centerId={centerId}
            />
        </div>
    );
}
