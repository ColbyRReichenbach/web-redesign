'use client';

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { initLuxuryReveals, initParallax } from '@/lib/luxury-init';

export const QuietLuxuryLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const pathname = usePathname();

    useEffect(() => {
        // Initialize GSAP effects on mount and route change
        initLuxuryReveals();
        initParallax();

        // Reveal the page (opacity 1)
        const overlay = document.getElementById('gl-transition-overlay');
        if (overlay) {
            overlay.classList.remove('gl-overlay-active');
        }
    }, [pathname]);

    return (
        <>
            <div id="gl-transition-overlay" className="gl-overlay-active" />
            <div className="min-h-screen">
                {children}
            </div>
        </>
    );
};
