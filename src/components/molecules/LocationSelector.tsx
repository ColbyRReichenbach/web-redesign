'use client';

import React, { useState, useMemo } from 'react';
import { MapPin, Search, ChevronDown, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from '@/context/LocationContext';
import { mockLocations } from '@/data/mockLocations';

export const LocationSelector: React.FC = () => {
    const { activeLocation, setActiveLocation } = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredLocations = useMemo(() => {
        if (!searchQuery) return mockLocations;
        const lowerQ = searchQuery.toLowerCase();
        return mockLocations.filter(loc =>
            loc.name.toLowerCase().includes(lowerQ) ||
            loc.address.city.toLowerCase().includes(lowerQ) ||
            loc.address.state.toLowerCase().includes(lowerQ) ||
            loc.address.zip.toLowerCase().includes(lowerQ)
        );
    }, [searchQuery]);

    return (
        <div className="relative z-50">
            {/* Trigger Button */}
            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-3 text-sm font-medium text-gray-600 hover:text-[#BFA078] transition-colors group"
            >
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-[#BFA078]/10 transition-colors">
                    <MapPin className="w-4 h-4" />
                </div>
                <div className="text-left hidden lg:block">
                    <p className="text-[9px] uppercase tracking-widest text-gray-400 font-bold mb-0.5">Your Retreat</p>
                    <div className="flex items-center gap-1">
                        <span className="line-clamp-1 max-w-[120px] text-xs font-bold text-gray-800">
                            {activeLocation ? activeLocation.address.city : 'Select Location'}
                        </span>
                        <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </div>
                </div>
                {/* Mobile/Tablet Compact View */}
                <div className="hidden md:block lg:hidden">
                    <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </div>
            </button>

            {/* Dropdown / Modal */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
                        />
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                            className="absolute top-full right-0 mt-4 w-[360px] max-h-[80vh] bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden flex flex-col"
                        >
                            <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                                <h3 className="text-lg font-serif italic text-gray-800 mb-3">Find your retreat</h3>
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Search by city, state, or zip..."
                                        className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-[#BFA078] transition-all"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        autoFocus
                                    />
                                </div>
                            </div>

                            <div className="overflow-y-auto flex-1 p-2">
                                {filteredLocations.length === 0 ? (
                                    <div className="p-8 text-center text-gray-400 text-sm">
                                        No locations found matching "{searchQuery}"
                                    </div>
                                ) : (
                                    <div className="space-y-1">
                                        {filteredLocations.map((loc) => (
                                            <button
                                                key={loc.id}
                                                onClick={() => {
                                                    setActiveLocation(loc);
                                                    setIsOpen(false);
                                                }}
                                                className={`w-full text-left p-3 rounded-xl transition-all duration-200 flex items-start justify-between group ${activeLocation?.id === loc.id
                                                    ? 'bg-[#BFA078]/10 text-[#BFA078] ring-1 ring-[#BFA078]/20'
                                                    : 'hover:bg-gray-50 text-gray-600'
                                                    }`}
                                            >
                                                <div>
                                                    <p className={`font-bold text-sm ${activeLocation?.id === loc.id ? 'text-[#BFA078]' : 'text-gray-900'}`}>
                                                        {loc.name.replace('Massage Heights ', '')}
                                                    </p>
                                                    <div className="flex items-center gap-2 mt-0.5">
                                                        <p className="text-xs text-gray-400">
                                                            {loc.address.street}, {loc.address.city}, {loc.address.state}
                                                        </p>
                                                        {loc.locationType === 'wellness-retreat' && (
                                                            <span className="text-[9px] font-bold uppercase tracking-wider bg-[#BFA078]/10 text-[#BFA078] px-1.5 py-0.5 rounded">
                                                                Full Service
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                {activeLocation?.id === loc.id && (
                                                    <Check className="w-4 h-4 text-[#BFA078] mt-1" />
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Footer / Current Selection Info */}
                            {activeLocation && (
                                <div className="p-3 bg-gray-50 border-t border-gray-100 text-[10px] text-center text-gray-400 font-medium">
                                    Showing services for {activeLocation.name}
                                </div>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};
