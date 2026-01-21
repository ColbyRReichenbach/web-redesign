export interface RetreatLocation {
    id: string;
    slug: string;
    name: string;
    address: {
        street: string;
        city: string;
        state: string;
        zip: string;
    };
    phone: string;
    coordinates: {
        lat: number;
        lng: number;
    };
    features: string[];
    images: {
        hero: string;
        interior: string[];
    };
    zenoti_center_id: string;
    availableServiceIds: string[]; // Explicit list of service IDs available at this location
}

export const mockLocations: RetreatLocation[] = [
    {
        id: "loc_1",
        slug: "morristown",
        name: "Massage Heights Morristown",
        address: {
            street: "88 Market Street",
            city: "Morristown",
            state: "NJ",
            zip: "07960"
        },
        phone: "(973) 555-0123",
        coordinates: { lat: 40.796, lng: -74.481 },
        features: ["Couples Suites", "Elevated Facials", "Himalayan Salt Stone"],
        images: {
            hero: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800"
            ]
        },
        zenoti_center_id: "5c5db717-e087-4c52-b964-3cf86172c29e",
        availableServiceIds: [
            'massage-swedish', 'massage-deep-tissue', 'massage-prenatal', 'massage-couples',
            'facial-essential', 'facial-anti-aging', 'facial-clear-skin',
            'tech-infrared-sauna' // Limited tech
        ]
    },
    {
        id: "loc_2",
        slug: "clemmons",
        name: "Massage Heights Clemmons",
        address: {
            street: "123 Main St",
            city: "Clemmons",
            state: "NC",
            zip: "27012"
        },
        phone: "(336) 555-0987",
        coordinates: { lat: 36.02, lng: -80.38 },
        features: ["Sports Massage", "Hydrafacial", "Ionization Therapy"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800"
            ]
        },
        zenoti_center_id: "dcd7f20e-c6ab-412b-827f-0d3fd3b49fc9",
        availableServiceIds: [
            'massage-swedish', 'massage-deep-tissue', 'massage-sports',
            'facial-essential', 'facial-hydrafacial',
            'tech-cryotherapy', 'tech-red-light', 'tech-lymphatic' // More tech focused
        ]
    }
];
