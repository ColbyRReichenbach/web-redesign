import { useState, useMemo, useEffect } from 'react';
import { zenoti, ZenotiSlot } from '@/lib/zenoti';

export interface TimeSlot {
    id: string;
    time: string;
    date: Date;
    isAvailable: boolean;
}

export const useZenotiBooking = (serviceId: string | null, centerId: string) => {
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
    const [providerPreference, setProviderPreference] = useState<'any' | 'specific'>('any');
    const [slots, setSlots] = useState<TimeSlot[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    // MOCK: Generate next 14 days of availability
    // In a real implementation, we might fetch "available days" from the API too.
    const calendarDays = useMemo(() => {
        const days: Date[] = [];
        const today = new Date();
        for (let i = 0; i < 14; i++) {
            const d = new Date(today);
            d.setDate(today.getDate() + i);
            days.push(d);
        }
        return days;
    }, []);

    // Fetch Slots when Date/Service/Center changes
    useEffect(() => {
        const fetchAvailability = async () => {
            if (!serviceId) return;

            setIsLoading(true);
            try {
                const apiSlots = await zenoti.getSlots(centerId, serviceId, selectedDate);

                // Transform API slots to internal structure
                // API mock returns ISO strings for date, we need Date objects
                const mappedSlots: TimeSlot[] = apiSlots.map((s, idx) => ({
                    id: s.slotId || `slot-${idx}`,
                    time: s.time,
                    date: new Date(s.date),
                    isAvailable: s.isAvailable
                }));

                setSlots(mappedSlots);
            } catch (err) {
                console.error("Failed to load availability", err);
                setSlots([]); // Clear or show error state
            } finally {
                setIsLoading(false);
            }
        };

        fetchAvailability();
    }, [selectedDate, serviceId, centerId]);

    const handleDateSelect = (date: Date) => {
        setSelectedDate(date);
        setSelectedSlot(null);
    };

    const handleSlotSelect = (slot: TimeSlot) => {
        setSelectedSlot(slot);
    };

    const checkoutUrl = useMemo(() => {
        if (!selectedSlot || !serviceId) return '#';
        const dateStr = selectedSlot.date.toISOString().split('T')[0];
        const timeStr = selectedSlot.date.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit' });
        return `/checkout?centerId=${centerId}&serviceId=${serviceId}&date=${dateStr}&time=${timeStr}`;
    }, [selectedSlot, serviceId, centerId]);

    return {
        selectedDate,
        selectedSlot,
        days: calendarDays,
        slots,
        isLoading, // Exposed for UI loading states
        providerPreference,
        setProviderPreference,
        selectDate: handleDateSelect,
        selectSlot: handleSlotSelect,
        checkoutUrl
    };
};
