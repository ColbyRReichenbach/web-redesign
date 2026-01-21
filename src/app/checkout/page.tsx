
'use client';

import React, { Suspense, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { Header } from '@/components/organisms/Header';
import { Footer } from '@/components/organisms/Footer';
import { OrderSummary } from '@/components/molecules/OrderSummary';
import { CheckoutForm } from '@/components/organisms/CheckoutForm';
import { services } from '@/data/services';
import { mockLocations, RetreatLocation } from '@/data/mockLocations';
import { motion } from 'framer-motion';
import { ShieldCheck, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

function CheckoutContent() {
    const searchParams = useSearchParams();

    // Parse params
    const centerId = searchParams.get('centerId');
    const serviceId = searchParams.get('serviceId');
    const date = searchParams.get('date') || 'Select Date';
    const time = searchParams.get('time') || 'Select Time';

    const service = useMemo(() => services.find(s => s.id === serviceId) || services[0], [serviceId]);
    const location = useMemo(() => mockLocations.find(loc => loc.zenoti_center_id === centerId) || mockLocations[0], [centerId]) as RetreatLocation;

    const handleComplete = (details: any) => {
        console.log('Booking Completed:', { service, location, date, time, details });
        alert('Booking Simulated Successfully! In a real app, this would process payment and confirm with Zenoti.');
    };

    return (
        <div className="min-h-screen bg-[#FDFBF7] text-[#4A4A4A]">
            <Header />

            <main className="max-w-7xl mx-auto px-6 py-12 md:py-20">
                {/* Breadcrumbs / Back */}
                <div className="mb-12">
                    <Link
                        href={`/book/${centerId}`}
                        className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#BFA078] hover:translate-x-[-4px] transition-transform inline-flex"
                    >
                        <ChevronLeft className="w-4 h-4" /> Back to Sanctuary Selection
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* Left: Form */}
                    <div className="lg:col-span-7">
                        <header className="mb-16">
                            <h1 className="text-4xl md:text-5xl font-serif italic text-[#2A2A2A] mb-4">Complete Your Retreat</h1>
                            <p className="text-gray-500 leading-relaxed max-w-lg">
                                You're one step away from your sanctuary. Review your details and finalize your booking below.
                            </p>
                        </header>

                        <CheckoutForm onComplete={handleComplete} />
                    </div>

                    {/* Right: Summary */}
                    <div className="lg:col-span-5">
                        <OrderSummary
                            service={service}
                            location={location}
                            date={date}
                            time={time}
                        />
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default function CheckoutPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center font-serif italic text-2xl text-[#BFA078]">Preparing your sanctuary...</div>}>
            <CheckoutContent />
        </Suspense>
    );
}
