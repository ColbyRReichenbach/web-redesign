'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { RetreatLocation, mockLocations } from '@/data/mockLocations';

interface LocationContextType {
    activeLocation: RetreatLocation | null;
    setActiveLocation: (location: RetreatLocation | null) => void;
    isLocationModalOpen: boolean;
    setLocationModalOpen: (isOpen: boolean) => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export function LocationProvider({ children }: { children: React.ReactNode }) {
    const [activeLocation, setActiveLocationState] = useState<RetreatLocation | null>(null);
    const [isLocationModalOpen, setLocationsModalOpen] = useState(false);

    // Helper to set location and persist ID
    const setActiveLocation = (location: RetreatLocation | null) => {
        setActiveLocationState(location);
        if (location) {
            localStorage.setItem('mh-active-location-id', location.id);
        } else {
            localStorage.removeItem('mh-active-location-id');
        }
    };

    // Load from localStorage on mount
    useEffect(() => {
        const savedId = localStorage.getItem('mh-active-location-id');
        if (savedId) {
            const found = mockLocations.find(l => l.id === savedId);
            if (found) {
                setActiveLocationState(found);
            }
        }
    }, []);

    return (
        <LocationContext.Provider value={{
            activeLocation,
            setActiveLocation,
            isLocationModalOpen,
            setLocationModalOpen: setLocationsModalOpen
        }}>
            {children}
        </LocationContext.Provider>
    );
}

export function useLocation() {
    const context = useContext(LocationContext);
    if (context === undefined) {
        throw new Error('useLocation must be used within a LocationProvider');
    }
    return context;
}
