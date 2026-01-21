'use client';

import React, { useState } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Star, ArrowRight, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { services, Service, ServiceCategory } from '@/data/services';
import ServiceModal from '@/components/molecules/ServiceModal';
import { mockLocations, RetreatLocation } from '@/data/mockLocations';
import { useZenotiAvailability } from '@/hooks/useZenotiAvailability';
import { useLocation } from '@/context/LocationContext';

import { BookingModal } from '@/components/organisms/BookingModal'; // Added import

export default function LocationPage() {
    const params = useParams();
    const slug = params?.slug as string;

    const location = mockLocations.find(loc => loc.slug === slug) as RetreatLocation;
    const { data: zenotiData, loading: zenotiLoading, error: zenotiError } = useZenotiAvailability(location?.zenoti_center_id || '');
    const [selectedService, setSelectedService] = useState<Service | null>(null);
    const [bookingService, setBookingService] = useState<Service | null>(null); // State for booking

    if (!location) {
        return notFound();
    }

    // Sync to global state so if they navigate away, this location remains active
    const { setActiveLocation } = useLocation();
    React.useEffect(() => {
        if (location) {
            setActiveLocation(location);
        }
    }, [location, setActiveLocation]);

    const handleBookService = (service: Service) => {
        setBookingService(service);
        setSelectedService(null); // Close details modal if open
    };

    return (
        <div className="min-h-screen bg-[#FDFBF7] text-[#4A4A4A]">
            {/* Location Hero */}
            <div className="relative h-[60vh] overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={location.images.hero}
                        alt={location.name}
                        className="w-full h-full object-cover brightness-[0.75]"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Back Navigation */}
                <div className="absolute top-28 left-6 md:left-12 z-20">
                    <Link
                        href="/locations"
                        className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest backdrop-blur-md bg-white/10 px-4 py-2 rounded-full border border-white/20 hover:bg-white/20"
                    >
                        <ArrowRight className="w-4 h-4 rotate-180" /> Back to Locations
                    </Link>
                </div>

                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 text-white">
                    <div className="max-w-7xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="flex items-center gap-2 text-[#BFA078] mb-4 uppercase tracking-widest text-xs font-bold">
                                <MapPin className="w-4 h-4" />
                                <span>{location.address.city}, {location.address.state}</span>
                                {location.locationType === 'wellness-retreat' && (
                                    <span className="ml-4 bg-[#BFA078] text-white px-2 py-0.5 rounded-full">
                                        Full Service Retreat
                                    </span>
                                )}
                            </div>
                            <h1 className="text-4xl md:text-6xl font-serif italic mb-6">{location.name}</h1>
                            <div className="flex flex-col md:flex-row gap-6 md:items-center text-sm opacity-90">
                                <p>{location.address.street}, {location.address.city}, {location.address.state} {location.address.zip}</p>
                                <div className="hidden md:block w-1 h-1 bg-white/50 rounded-full" />
                                <p className="flex items-center gap-2"><Phone className="w-4 h-4" /> {location.phone}</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-16">

                {/* Left Column: Services & Info */}
                <div className="lg:col-span-2">
                    <div className="mb-16">
                        <h2 className="text-2xl font-serif italic mb-6 text-[#2A2A2A]">Retreat Features</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {location.features.map((feature, i) => (
                                <div key={i} className="flex items-center gap-3 p-4 bg-white border border-[#EEE] rounded-lg">
                                    <div className="p-2 bg-[#FDFBF7] rounded-full text-[#BFA078]">
                                        <Check className="w-4 h-4" />
                                    </div>
                                    <span className="text-sm font-medium">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-2xl border border-[#EEE] shadow-sm">
                        <h2 className="text-2xl font-serif italic mb-6 text-[#2A2A2A]">Service Menu</h2>

                        {/* Connection Status Indicator */}
                        <div className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                            {zenotiLoading && <span className="text-[#BFA078]">Connecting to Retreat...</span>}
                            {zenotiData && <span className="text-green-600">● Live Availability Connected</span>}
                            {zenotiError && <span className="text-red-400">● Offline Mode</span>}
                        </div>

                        <div className="space-y-6">
                            <ServiceCategoryGroup title="Massage Therapy" category="massage" location={location} onSelectService={setSelectedService} onBookService={handleBookService} />
                            <ServiceCategoryGroup title="Facial Therapy" category="facial" location={location} onSelectService={setSelectedService} onBookService={handleBookService} />
                            <ServiceCategoryGroup title="Wellness Tech" category="tech" location={location} onSelectService={setSelectedService} onBookService={handleBookService} />
                        </div>
                    </div>
                </div>

                {/* Right Column: Sticky Booking Card */}
                <div className="lg:col-span-1">
                    <div className="sticky top-8 bg-[#2A2A2A] text-white p-8 rounded-2xl shadow-xl">
                        <h3 className="text-xl font-serif italic mb-2">Book Your Visit</h3>
                        <p className="text-white/60 text-sm mb-8">Select a service to see availability.</p>

                        <button
                            onClick={() => {
                                const defaultService = services.find(s => s.slug === 'deep-tissue-massage');
                                if (defaultService) handleBookService(defaultService);
                            }}
                            className="block w-full bg-[#BFA078] hover:bg-[#A88C66] text-white py-4 rounded-full font-bold mb-4 transition-colors text-center uppercase tracking-widest text-xs"
                        >
                            Book Appointment
                        </button>
                        <Link href="/gift-cards" className="block w-full border border-white/20 hover:border-white/40 text-white py-4 rounded-full font-bold transition-colors text-center uppercase tracking-widest text-xs">
                            Buy Gift Card
                        </Link>

                        <div className="mt-8 pt-8 border-t border-white/10 text-center">
                            <p className="text-xs uppercase tracking-widest opacity-50 mb-2">Hours Today</p>
                            <p className="font-serif text-lg">9:00 AM – 9:00 PM</p>
                        </div>
                    </div>
                </div>

            </div>

            {/* Contextual Service Modal */}
            <ServiceModal
                isOpen={!!selectedService}
                onClose={() => setSelectedService(null)}
                service={selectedService}
                locationSlug={slug}
                isAvailableAtLocation={location?.availableServiceIds.includes(selectedService?.id || '')}
                onBook={() => selectedService && handleBookService(selectedService)}
            />

            {/* Booking Modal */}
            <BookingModal
                isOpen={!!bookingService}
                onClose={() => setBookingService(null)}
                service={bookingService}
                centerId={location.zenoti_center_id}
            />
        </div>
    );
}

function ServiceCategoryGroup({ title, category, location, onSelectService, onBookService }: {
    title: string,
    category: ServiceCategory,
    location: RetreatLocation,
    onSelectService: (s: Service) => void,
    onBookService: (s: Service) => void
}) {
    // Filter services that match the category AND are available at this location
    const categoryServices = services.filter(s =>
        s.category === category &&
        location.availableServiceIds.includes(s.id)
    );

    // Hide entire category if no services available
    if (categoryServices.length === 0) return null;

    return (
        <div className="bg-white rounded-xl overflow-hidden border border-[#E5E5E5]">
            <div className="px-6 py-4 bg-[#F9F9F9] border-b border-[#E5E5E5]">
                <h3 className="text-sm font-bold tracking-widest text-[#4A4A4A] uppercase">{title}</h3>
            </div>
            <div className="divide-y divide-[#E5E5E5]">
                {categoryServices.map((service) => (
                    <ServiceItem key={service.id} service={service} location={location} onSelect={() => onSelectService(service)} onBook={() => onBookService(service)} />
                ))}
            </div>
        </div>
    );
}

function ServiceItem({ service, location, onSelect, onBook }: { service: Service, location: RetreatLocation, onSelect: () => void, onBook: () => void }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="bg-white">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between px-6 py-4 hover:bg-[#FDFBF7] transition-colors"
            >
                <div className="text-left">
                    <h4 className="font-serif text-[#4A4A4A] text-lg">{service.title}</h4>
                    <p className="text-xs text-gray-400 mt-1 line-clamp-1">{service.shortDescription}</p>
                </div>
                <div>
                    {isOpen ? <ChevronUp className="w-5 h-5 text-[#BFA078]" /> : <ChevronDown className="w-5 h-5 text-gray-300" />}
                </div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden bg-[#FDFBF7]"
                    >
                        <div className="px-6 pb-6 pt-2">
                            <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                                {service.fullDescription}
                            </p>
                            <div className="flex gap-4">
                                <button
                                    onClick={onSelect}
                                    className="text-xs font-bold uppercase tracking-widest text-[#BFA078] hover:text-[#A88B60]"
                                >
                                    Learn More
                                </button>
                                <button
                                    onClick={onBook}
                                    className="text-xs font-bold uppercase tracking-widest text-[#4A4A4A] hover:underline"
                                >
                                    Book Now
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
