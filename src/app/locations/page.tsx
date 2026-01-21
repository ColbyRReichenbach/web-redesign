'use client';

import React, { Suspense, useState, useMemo } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { MapPin, Phone, ArrowRight, X, Search, Navigation } from 'lucide-react';
import { mockLocations, RetreatLocation } from '@/data/mockLocations';
import { services } from '@/data/services';
import { Header } from '@/components/organisms/Header';

import { useGeoLocation } from '@/hooks/useGeoLocation';

function LocatorContent() {
    const searchParams = useSearchParams();
    const serviceSlug = searchParams.get('service');

    // Find filtered service details if param exists
    const filteredService = serviceSlug ? services.find(s => s.slug === serviceSlug) : null;

    // Filter locations logic
    const { latitude, longitude, error: geoError } = useGeoLocation();

    // Search States
    const [searchQuery, setSearchQuery] = useState('');
    const [maxDistance, setMaxDistance] = useState(50); // Default 50 miles
    const [useCurrentLocation, setUseCurrentLocation] = useState(false);

    // Filter filteredService is defined above

    // Helper: Haversine Distance Calculation (Miles)
    const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
        const R = 3958.8; // Radius of Earth in miles
        const dLat = (lat2 - lat1) * (Math.PI / 180);
        const dLon = (lon2 - lon1) * (Math.PI / 180);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    };

    // Filter & Sort Logic
    const processedLocations = useMemo(() => {
        let locs = mockLocations;

        // 1. Filter by Service (Existing)
        if (filteredService) {
            locs = locs.filter(loc => loc.availableServiceIds.includes(filteredService.id));
        }

        // 2. Filter by Search Query (Name, City, Zip)
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            locs = locs.filter(loc =>
                loc.name.toLowerCase().includes(query) ||
                loc.address.city.toLowerCase().includes(query) ||
                loc.address.zip.includes(query)
            );
        }

        // 3. Filter by Distance (If User Location is enabled/available)
        if (useCurrentLocation && latitude && longitude) {
            locs = locs.map(loc => ({
                ...loc,
                distance: calculateDistance(latitude, longitude, loc.coordinates.lat, loc.coordinates.lng)
            })).filter(loc => (loc as any).distance <= maxDistance)
                .sort((a, b) => (a as any).distance - (b as any).distance);
        }

        return locs;
    }, [searchQuery, filteredService, useCurrentLocation, latitude, longitude, maxDistance]);

    const displayedLocations = processedLocations;

    return (
        <div className="min-h-screen bg-[#FDFBF7] text-[#4A4A4A]">
            {/* Header */}
            {/* Header / Hero */}
            <div className="relative pt-40 pb-20 px-6 overflow-hidden bg-[#2A2A2A] text-white">
                <div className="absolute inset-0 opacity-40">
                    <img
                        src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000"
                        alt="Background"
                        className="w-full h-full object-cover grayscale"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A2A2A] via-[#2A2A2A]/80 to-transparent" />

                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-serif italic mb-6">Find Your Sanctuary</h1>

                    {/* Search Component */}
                    <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-2xl mt-8">
                        <div className="flex flex-col md:flex-row gap-4 items-center">
                            {/* Text Input */}
                            <div className="relative w-full md:flex-grow">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="Search by City, State, or Zip..."
                                    value={searchQuery}
                                    onChange={(e) => {
                                        setSearchQuery(e.target.value);
                                        setUseCurrentLocation(false); // Disable geo sort if typing manually
                                    }}
                                    className="w-full bg-white/10 border border-white/20 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-white/50 focus:outline-none focus:bg-white/20 transition-all font-light tracking-wide"
                                />
                            </div>

                            {/* Separator */}
                            <span className="text-white/40 text-sm font-serif italic">or</span>

                            {/* Use My Location Button */}
                            <button
                                onClick={() => {
                                    setUseCurrentLocation(!useCurrentLocation);
                                    setSearchQuery(''); // Clear manual search
                                }}
                                className={`flex items-center gap-2 px-6 py-3 rounded-xl border transition-all duration-300 font-bold text-xs uppercase tracking-widest whitespace-nowrap ${useCurrentLocation ? 'bg-[#BFA078] border-[#BFA078] text-white shadow-lg shadow-[#BFA078]/30' : 'bg-transparent border-white/30 text-white hover:bg-white/10'}`}
                            >
                                <Navigation className={`w-4 h-4 ${useCurrentLocation ? 'fill-current' : ''}`} />
                                {useCurrentLocation ? 'Using Location' : 'Use My Location'}
                            </button>
                        </div>

                        {/* Distance Slider (Only visible when Use My Location is active) */}
                        {useCurrentLocation && (
                            <div className="mt-6 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                                <span className="text-xs font-bold uppercase tracking-widest text-[#BFA078] whitespace-nowrap">Distance Radius:</span>
                                <input
                                    type="range"
                                    min="5"
                                    max="500"
                                    step="5"
                                    value={maxDistance}
                                    onChange={(e) => setMaxDistance(parseInt(e.target.value))}
                                    className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#BFA078]"
                                />
                                <span className="text-sm font-serif italic whitespace-nowrap w-24 text-right">{maxDistance} miles</span>
                            </div>
                        )}

                        {/* Error Message for Geo */}
                        {useCurrentLocation && geoError && (
                            <div className="mt-2 text-red-300 text-xs text-left">
                                Unable to retrieve location: {geoError}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Filter Context Message */}
            {filteredService && (
                <div className="bg-[#BFA078]/10 border-b border-[#BFA078]/20 px-6 py-4">
                    <div className="max-w-7xl mx-auto flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-bold uppercase tracking-widest text-[#BFA078]">Filtering by Service:</span>
                            <span className="font-serif italic text-lg">{filteredService.title}</span>
                        </div>
                        <Link href="/locations" className="text-xs font-bold uppercase tracking-widest opacity-60 hover:opacity-100 flex items-center gap-1">
                            <X className="w-4 h-4" /> Clear Filter
                        </Link>
                    </div>
                </div>
            )}

            {/* Locations Grid */}
            <div className="max-w-7xl mx-auto px-6 py-16">
                {displayedLocations.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {displayedLocations.map((location) => (
                            <Link
                                key={location.id}
                                href={`/locations/${location.slug}`}
                                className="group flex flex-col h-full bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-[#E5E5E5] hover:border-[#BFA078]/50"
                            >
                                <div className="relative h-48 overflow-hidden flex-shrink-0">
                                    <img
                                        src={location.images.hero}
                                        alt={location.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent z-10" />
                                    <div className="absolute bottom-4 left-4 text-white flex items-center gap-1 text-xs font-bold uppercase tracking-widest z-20">
                                        <MapPin className="w-3 h-3" />
                                        <span>{location.address.city}, {location.address.state}</span>
                                        {(location as any).distance && (
                                            <span className="ml-2 pl-2 border-l border-white/40 text-[#BFA078]">
                                                {Math.round((location as any).distance)} mi
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-serif text-xl text-[#2A2A2A] group-hover:text-[#BFA078] transition-colors">{location.name}</h3>
                                        {location.locationType === 'wellness-retreat' && (
                                            <span className="text-[10px] font-bold uppercase tracking-wider bg-[#BFA078]/10 text-[#BFA078] px-2 py-1 rounded-full whitespace-nowrap ml-2">
                                                Full Service
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm text-gray-500 mb-6 line-clamp-2">
                                        {location.address.street}, {location.address.city}
                                    </p>

                                    <div className="mt-auto flex flex-col gap-3">
                                        <div className="flex items-center justify-between text-[#BFA078]">
                                            <span className="text-xs font-bold uppercase tracking-widest">View Details</span>
                                            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                                        </div>
                                        <Link
                                            href={`/locations/${location.slug}`}
                                            className="w-full bg-[#2A2A2A] text-white py-3 rounded-full text-center text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors"

                                        >
                                            Book Now
                                        </Link>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <h3 className="text-2xl font-serif italic text-gray-400 mb-4">No locations found.</h3>
                        <p className="text-gray-500 mb-8">
                            We couldn't find any locations offering <strong>{filteredService?.title}</strong> nearby.
                        </p>
                        <Link href="/locations" className="inline-block px-8 py-3 rounded-full bg-[#2A2A2A] text-white font-bold tracking-widest uppercase text-sm hover:bg-black transition-colors">
                            View All Locations
                        </Link>
                    </div>
                )}
            </div>

        </div>
    );
}

export default function LocatorPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center">Loading Locator...</div>}>
            <LocatorContent />
        </Suspense>
    );
}
