export interface ZenotiSlot {
    time: string;
    date: string; // ISO string
    isAvailable: boolean;
    slotId?: string;
}

export interface ZenotiUser {
    id: string;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    centerId: string;
    isMember: boolean;
    token: string;
}

const API_URL = process.env.NEXT_PUBLIC_ZENOTI_API_URL || 'https://api.zenoti.com/v1';
const API_KEY = process.env.ZENOTI_API_KEY || ''; // Server-side usage mainly

export const zenoti = {
    /**
     * Check availability for a specific service at a location.
     */
    getSlots: async (centerId: string, serviceId: string, date: Date): Promise<ZenotiSlot[]> => {
        // Fallback to Mocks if no API URL configured or explicitly disabled
        if (process.env.NEXT_PUBLIC_USE_MOCKS === 'true' || !API_KEY) {
            console.log('Zenoti: Using Mock Availability');
            return generateMockSlots(date);
        }

        try {
            const dateStr = date.toISOString().split('T')[0];
            const response = await fetch(`${API_URL}/centers/${centerId}/services/${serviceId}/availability?date=${dateStr}`, {
                headers: {
                    'Authorization': `apikey ${API_KEY}`,
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) throw new Error('Failed to fetch slots');
            return await response.json();
        } catch (error) {
            console.error('Zenoti API Error:', error);
            // Fallback to mocks on error to prevent UI breakage during dev
            return generateMockSlots(date);
        }
    },

    /**
     * Authenticate a user.
     */
    loginUser: async (username: string, password: string): Promise<ZenotiUser | null> => {
        if (process.env.NEXT_PUBLIC_USE_MOCKS === 'true') {
            // Mock Login for "Colby"
            if (username.toLowerCase().includes('colby')) {
                return {
                    id: 'mock-user-123',
                    username: 'colbyrclmb',
                    email: 'colbyrreichenabch@gmail.com',
                    firstName: 'Colby',
                    lastName: 'Reichenbach',
                    centerId: 'center-1',
                    isMember: true,
                    token: 'mock-token-abc'
                };
            }
            return null;
        }

        try {
            const response = await fetch(`${API_URL}/guests/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `apikey ${API_KEY}` },
                body: JSON.stringify({ username, password })
            });

            if (!response.ok) throw new Error('Login failed');
            return await response.json();
        } catch (error) {
            console.error('Zenoti Login Error:', error);
            return null;
        }
    },

    /**
     * Create a booking.
     */
    createBooking: async (bookingDetails: any): Promise<{ success: boolean; orderId?: string; error?: string }> => {
        if (process.env.NEXT_PUBLIC_USE_MOCKS === 'true' || !API_KEY) {
            return { success: true, orderId: `MH-${Math.floor(1000 + Math.random() * 9000)}` };
        }

        try {
            const response = await fetch(`${API_URL}/bookings`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `apikey ${API_KEY}` },
                body: JSON.stringify(bookingDetails)
            });

            if (!response.ok) throw new Error('Booking failed');
            const data = await response.json();
            return { success: true, orderId: data.invoiceId || data.orderId };
        } catch (error) {
            console.error('Zenoti Booking Error:', error);
            return { success: false, error: 'Failed to create booking' };
        }
    }
};

// --- MOCK GENERATOR (Moved from Hook) ---
function generateMockSlots(date: Date): ZenotiSlot[] {
    const slots: ZenotiSlot[] = [];
    const seed = date.getDate();
    const startHour = 9;
    const endHour = 20;

    for (let h = startHour; h < endHour; h++) {
        // Hourly
        const timeDate = new Date(date);
        timeDate.setHours(h, 0, 0, 0);
        slots.push({
            time: timeDate.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
            date: timeDate.toISOString(),
            isAvailable: (h + seed) % 3 !== 0
        });

        // Half-past
        const timeHalf = new Date(date);
        timeHalf.setHours(h, 30, 0, 0);
        slots.push({
            time: timeHalf.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
            date: timeHalf.toISOString(),
            isAvailable: (h + seed + 1) % 4 !== 0
        });
    }
    return slots;
}
