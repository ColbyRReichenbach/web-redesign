import { useState, useMemo } from 'react';

export interface TimeSlot {
    id: string;
    time: string; // "2:00 PM"
    date: Date;
    isAvailable: boolean;
}

export interface DayAvailability {
    date: Date;
    slots: TimeSlot[];
}

export const useZenotiBooking = (serviceId: string | null, centerId: string) => {
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
    const [providerPreference, setProviderPreference] = useState<'any' | 'specific'>('any');

    // MOCK: Generate next 14 days of availability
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

    // MOCK: Generate slots for the selected date
    const daySlots = useMemo(() => {
        if (!selectedDate) return [];

        const slots: TimeSlot[] = [];
        // Generate pseudo-random availability based on date hash to keep it consistent but "varied"
        const seed = selectedDate.getDate();

        const startHour = 9; // 9 AM
        const endHour = 20; // 8 PM

        for (let h = startHour; h < endHour; h++) {
            // Create "on the hour" slot
            const isAvailable = (h + seed) % 3 !== 0; // Random-ish unavailability

            const timeDate = new Date(selectedDate);
            timeDate.setHours(h, 0, 0, 0);

            slots.push({
                id: `slot-${h}-00`,
                time: timeDate.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
                date: timeDate,
                isAvailable
            });

            // Create "half past" slot
            const isHalfAvailable = (h + seed + 1) % 4 !== 0;
            const timeHalfDate = new Date(selectedDate);
            timeHalfDate.setHours(h, 30, 0, 0);

            slots.push({
                id: `slot-${h}-30`,
                time: timeHalfDate.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
                date: timeHalfDate,
                isAvailable: isHalfAvailable
            });
        }
        return slots;
    }, [selectedDate]);


    const handleDateSelect = (date: Date) => {
        setSelectedDate(date);
        setSelectedSlot(null); // Reset slot when date changes
    };

    const handleSlotSelect = (slot: TimeSlot) => {
        setSelectedSlot(slot);
    };

    // Deep Link Construction
    // Note: Zenoti Webstore Deep Linking is complex. 
    // Usually: https://<domain>/webstoreNew/services/<centerId>?serviceId=<id>&date=...
    // For this prototype, we'll construct a URL that *would* be the deep link.
    const checkoutUrl = useMemo(() => {
        if (!selectedSlot || !serviceId) return '#';

        // Format date as YYYY-MM-DD
        const dateStr = selectedSlot.date.toISOString().split('T')[0];
        // Format time as HH:mm
        const timeStr = selectedSlot.date.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit' });

        return `https://massageheights.zenoti.com/webstoreNew/services/${centerId}?service=${serviceId}&date=${dateStr}&time=${timeStr}`;
    }, [selectedSlot, serviceId, centerId]);

    return {
        selectedDate,
        selectedSlot,
        days: calendarDays,
        slots: daySlots,
        providerPreference,
        setProviderPreference,
        selectDate: handleDateSelect,
        selectSlot: handleSlotSelect,
        checkoutUrl
    };
};
