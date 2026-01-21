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
    locationType: 'wellness-retreat' | 'standard';
    availableServiceIds: string[]; // Explicit list of service IDs available at this location
}



export const mockLocations: RetreatLocation[] = [
    {
        id: "loc_1_www.heightswellnessretreat.com",
        slug: "www.heightswellnessretreat.com",
        name: "Heights Wellness Retreat",
        address: {
            street: "13750 US Hwy 281 N, Suite 925",
            city: "San Antonio",
            state: "TX",
            zip: "78232"
        },
        phone: "(844) 297-4007",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "7798226b-3dd2-4a20-9e48-2807f962676c",
        locationType: 'wellness-retreat',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
            'tech-cryotherapy',
            'tech-infrared-sauna',
            'tech-red-light',
            'tech-halotherapy',
            'tech-lymphatic',
        ]
    },
    {
        id: "loc_2_ironworks",
        slug: "ironworks",
        name: "Massage Heights Ironworks",
        address: {
            street: "2721 East 86th Street, Suite 160",
            city: "Indianapolis",
            state: "IN",
            zip: "46240"
        },
        phone: "(317) 659-8151",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "2c75ce5b-e7af-4978-bc3e-8957e9b872e8",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_3_4s-ranch",
        slug: "4s-ranch",
        name: "Massage Heights 4S Ranch",
        address: {
            street: "10413 Craftsman Way, Suite 100",
            city: "San Diego",
            state: "CA",
            zip: "92127"
        },
        phone: "(858) 346-6542",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "5a9d4d9a-c631-430c-a8da-6d8bdfc2ba9f",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_4_jetton-village",
        slug: "jetton-village",
        name: "Massage Heights Jetton Village",
        address: {
            street: "19818 North Cove Road, Suite A, ",
            city: "Cornelius",
            state: "NC",
            zip: "28031"
        },
        phone: "(704) 706-2065",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "c6498fe6-c11e-48fe-bfc6-8ebec971cdef",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_5_abilene",
        slug: "abilene",
        name: "Massage Heights Abilene",
        address: {
            street: "3777 Catclaw Drive, ",
            city: "Abilene",
            state: "TX",
            zip: "79606"
        },
        phone: "(325) 309-5047",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "64a63769-8ffd-46d0-b0a5-cb9d414ac67a",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
        ]
    },
    {
        id: "loc_6_johnston",
        slug: "johnston",
        name: "Massage Heights Johnston",
        address: {
            street: "5441 Northwest 86th Street, Suite 300",
            city: "Johnston",
            state: "IA",
            zip: "50131"
        },
        phone: "(515) 325-4367",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "fd1e23cf-c83f-41f1-a594-212363526d67",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_7_kingwood",
        slug: "kingwood",
        name: "Massage Heights Kingwood",
        address: {
            street: "4580 Kingwood Drive, Suite C",
            city: "Kingwood",
            state: "TX",
            zip: "77345"
        },
        phone: "(713) 322-9175",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "5e8b1b6f-d0b0-4f2c-9278-05b88450ed7a",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
        ]
    },
    {
        id: "loc_8_adobe-plaza",
        slug: "adobe-plaza",
        name: "Massage Heights Adobe Plaza",
        address: {
            street: "1371 West Warm Springs Road, Suite B",
            city: "Henderson",
            state: "NV",
            zip: "89014"
        },
        phone: "(702) 718-5930",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "cbac4fab-9e76-4a63-8002-4ac6084ac0a5",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_9_sugarland",
        slug: "sugarland",
        name: "Massage Heights Sugarland",
        address: {
            street: "1875 Highway 6, Suite 500",
            city: "Sugar Land",
            state: "TX",
            zip: "77478"
        },
        phone: "(281) 532-8702",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "88d33adc-5445-4b94-b837-2a3112d9d91b",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_10_the-woodlands",
        slug: "the-woodlands",
        name: "Massage Heights The Woodlands",
        address: {
            street: "1900 Lake Woodlands Drive, Suite 400",
            city: "The Woodlands",
            state: "TX",
            zip: "77380"
        },
        phone: "(832) 900-7788",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "38fa93da-8ee2-43d1-99d2-89b264dcc0fb",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_11_alamo-heights",
        slug: "alamo-heights",
        name: "Massage Heights Alamo Heights",
        address: {
            street: "999 East Basse Road, Suite 165",
            city: "San Antonio",
            state: "TX",
            zip: "78209"
        },
        phone: "(210) 343-1116",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "cf66758d-63bf-485e-9478-bcf0fe7a1f7c",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_12_leawood",
        slug: "leawood",
        name: "Massage Heights Leawood",
        address: {
            street: "4800 West 135th Street, Suite 270",
            city: "Leawood",
            state: "KS",
            zip: "66209"
        },
        phone: "(913) 285-8228",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "40955ffa-7b78-492d-8cb2-9ef8a56d5675",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_13_led-light-therapy",
        slug: "led-light-therapy",
        name: "Massage Heights Lenexa City Center",
        address: {
            street: "16808 West 89th Street, ",
            city: "Lenexa",
            state: "KS",
            zip: "66219"
        },
        phone: "(913) 521-5808",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "c7df7f3a-1fb7-4b85-bb74-760783e83550",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_14_leon-springs",
        slug: "leon-springs",
        name: "Massage Heights Leon Springs",
        address: {
            street: "23535 W Interstate 10 Frontage Road, Ste 2104",
            city: "San Antonio",
            state: "TX",
            zip: "78257"
        },
        phone: "(210) 361-8075",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "5dbe0ff1-e973-4ba0-b388-40be8eb0e4e5",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_15_ames",
        slug: "ames",
        name: "Massage Heights Ames",
        address: {
            street: "637 Lincoln Way, Suite 103",
            city: "Ames",
            state: "IA",
            zip: "50010"
        },
        phone: "(515) 808-5360",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "2ac65837-9c19-4bd4-840a-3c1565583d25",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_16_shoal-creek",
        slug: "shoal-creek",
        name: "Massage Heights Shoal Creek",
        address: {
            street: "9225 Northeast Missouri Highway 152, ",
            city: "Kansas City",
            state: "MO",
            zip: "64158"
        },
        phone: "(816) 693-2354",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "247e7b27-9548-4424-aff6-bd6b441adce6",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_17_ankeny",
        slug: "ankeny",
        name: "Massage Heights Ankeny",
        address: {
            street: "2732 Southeast Delaware Avenue, Suite 260",
            city: "Ankeny",
            state: "IA",
            zip: "50021"
        },
        phone: "(515) 325-8416",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "bebf5a68-ee98-42bf-b5cc-94446723cd4c",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
        ]
    },
    {
        id: "loc_18_medical-center",
        slug: "medical-center",
        name: "Massage Heights Medical Center",
        address: {
            street: "9820 Huebner Road, Suite 101",
            city: "San Antonio",
            state: "TX",
            zip: "78240"
        },
        phone: "(210) 920-6540",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "ead30daa-1570-45d9-8e7b-e52ca2acfa07",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
        ]
    },
    {
        id: "loc_19_memorial-city",
        slug: "memorial-city",
        name: "Massage Heights Town and Country",
        address: {
            street: "600 West Sam Houston Parkway N, Suite 740",
            city: "Houston",
            state: "TX",
            zip: "77024"
        },
        phone: "(832) 847-7648",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "5ec3d355-aca6-4b4e-94fa-ba28caceecd5",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_20_bandera",
        slug: "bandera",
        name: "Massage Heights Bandera",
        address: {
            street: "9110 North Loop 1604 West Access Rd., Suite 106",
            city: "San Antonio",
            state: "TX",
            zip: "78249"
        },
        phone: "(210) 361-7168",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "821dc33d-0831-413a-bcbb-be9d486cd692",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_21_midtown-houston",
        slug: "midtown-houston",
        name: "Massage Heights Midtown Houston",
        address: {
            street: "2625 Louisiana Street, Suite H",
            city: "Houston",
            state: "TX",
            zip: "77006"
        },
        phone: "(832) 210-1761",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "e95588f3-d889-4832-8b84-a30ff9ade2a7",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_22_mission-viejo",
        slug: "mission-viejo",
        name: "Massage Heights Mission Viejo",
        address: {
            street: "26032 Marguerite Parkway, Suite A2",
            city: "Mission Viejo",
            state: "CA",
            zip: "92692"
        },
        phone: "(949) 528-4390",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "dbf0c365-6584-486c-9923-98840760de9f",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_23_baybrook",
        slug: "baybrook",
        name: "Massage Heights Baybrook",
        address: {
            street: "1373 Bay Area Boulevard, ",
            city: "Webster",
            state: "TX",
            zip: "77598"
        },
        phone: "(832) 934-9035",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "d36a7976-5ac4-419b-bf88-90296e76497e",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_24_morristown",
        slug: "morristown",
        name: "Massage Heights Morristown",
        address: {
            street: "40 West Park Place, Suite 7",
            city: "Morristown",
            state: "NJ",
            zip: "07960"
        },
        phone: "(973) 840-8875",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "8f097386-f338-4796-ba01-2bc9c3ccca94",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_25_mueller",
        slug: "mueller",
        name: "Massage Heights Mueller",
        address: {
            street: "1911 Aldrich Street, Suite 170",
            city: "Austin",
            state: "TX",
            zip: "78723"
        },
        phone: "(512) 967-0624",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "296d7374-6469-433b-a6e0-f2b3a00af63f",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_26_new-braunfels",
        slug: "new-braunfels",
        name: "Massage Heights New Braunfels - Creekside",
        address: {
            street: "2830 Town Center Drive, Suite 125",
            city: "New Braunfels",
            state: "TX",
            zip: "78130"
        },
        phone: "(832) 934-8801",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "c206cc51-5f20-4ed2-bff5-bcba49fcb602",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_27_newport-beach",
        slug: "newport-beach",
        name: "Massage Heights Newport Beach",
        address: {
            street: "1334 Bison Avenue, ",
            city: "Newport Beach",
            state: "CA",
            zip: "92660"
        },
        phone: "(949) 644-7352",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "43d5e49b-57e6-44d9-b6b4-612df02897cf",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_28_north-natomas",
        slug: "north-natomas",
        name: "Massage Heights North Natomas",
        address: {
            street: "2761 Del Paso Road, Suite 100",
            city: "Sacramento",
            state: "CA",
            zip: "95835"
        },
        phone: "(530) 443-5029",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "0bd7aedb-aeae-41a5-b578-07325b2fcb5b",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_29_novato",
        slug: "novato",
        name: "Massage Heights Hamilton Marketplace",
        address: {
            street: "5800 Nave Drive, Suite H",
            city: "Novato",
            state: "CA",
            zip: "94949"
        },
        phone: "(415) 488-8255",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "d36f5861-913b-47a8-a3f4-b71abf4fc34b",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_30_bulverde",
        slug: "bulverde",
        name: "Massage Heights 1604 & Bulverde Rd. ",
        address: {
            street: "17230 Autry Pond Rd, Ste 113",
            city: "San Antonio",
            state: "TX",
            zip: "78247"
        },
        phone: "(210) 361-2257",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "629b66dc-cc33-4d1a-8ead-ffe20bd486ee",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_31_nugget-plaza",
        slug: "nugget-plaza",
        name: "Massage Heights Nugget Plaza",
        address: {
            street: "761 Pleasant Grove Boulevard, Suite 120",
            city: "Roseville",
            state: "CA",
            zip: "95678"
        },
        phone: "(916) 302-4374",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "dcf55f12-7bba-47be-a222-77359c68e86e",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_32_carmel",
        slug: "carmel",
        name: "Massage Heights Meridian and Main",
        address: {
            street: "1438 West Main Street, Suite 103",
            city: "Carmel",
            state: "IN",
            zip: "46032"
        },
        phone: "(317) 824-9258",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "d38a19b7-6468-4af0-8b5e-093627ae2ff5",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_33_parmer-crossing",
        slug: "parmer-crossing",
        name: "Massage Heights Parmer Crossing",
        address: {
            street: "9231 West Parmer Lane, Suite 103",
            city: "Austin",
            state: "TX",
            zip: "78717"
        },
        phone: "(512) 967-0729",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "cb6f4ffd-5d01-4839-81e7-2af18054a15f",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_34_pine-ridge-crossing",
        slug: "pine-ridge-crossing",
        name: "Massage Heights Pine Ridge Crossing",
        address: {
            street: "2348 Pine Ridge Road, ",
            city: "Naples",
            state: "FL",
            zip: "34109"
        },
        phone: "(239) 734-7323",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "04c153fa-9e23-4bdf-bcde-69215cb94278",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_35_carmel-valley",
        slug: "carmel-valley",
        name: "Massage Heights Carmel Valley",
        address: {
            street: "3810 Valley Centre Drive, Suite 901",
            city: "San Diego",
            state: "CA",
            zip: "92130"
        },
        phone: "(858) 264-0548",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "80000ea7-3f2d-47d2-a97a-c65fcf709a77",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_36_potranco-village",
        slug: "potranco-village",
        name: "Massage Heights Potranco Village",
        address: {
            street: "430 West Loop 1604 North, Suite 111",
            city: "San Antonio",
            state: "TX",
            zip: "78251"
        },
        phone: "(210) 762-6310",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "cfa7851d-6672-4782-a206-713f4120b55e",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_37_alamo-ranch",
        slug: "alamo-ranch",
        name: "Massage Heights Alamo Ranch",
        address: {
            street: "11975 Alamo Ranch Pkwy, Suite 106, ",
            city: "San Antonio",
            state: "TX",
            zip: "78253"
        },
        phone: "(210) 585-4362",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "dd5a9c36-479c-44a7-9b73-6c589ff28249",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_38_rancho-penasquitos",
        slug: "rancho-penasquitos",
        name: "Massage Heights Rancho Penasquitos",
        address: {
            street: "13223 Black Mountain Road, Suite 7",
            city: "San Diego",
            state: "CA",
            zip: "92129"
        },
        phone: "(858) 239-2367",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "c0508299-443f-40bc-b857-fbc5d4770148",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_39_cedar-park",
        slug: "cedar-park",
        name: "Massage Heights Cedar Park",
        address: {
            street: "5001 183A Frontage Road, Suite 200",
            city: "Cedar Park",
            state: "TX",
            zip: "78613"
        },
        phone: "(512) 980-1651",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "5c8747a3-ffd4-4fb2-9846-6b93b3adb542",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_40_river-oaks",
        slug: "river-oaks",
        name: "Massage Heights River Oaks",
        address: {
            street: "2055 Westheimer Road, Suite 155",
            city: "Houston",
            state: "TX",
            zip: "77098"
        },
        phone: "(713) 588-0170",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "e9b3b597-b40f-4348-8a49-66354ebb7463",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_41_robertsons-creek",
        slug: "robertsons-creek",
        name: "Massage Heights Robertsons Creek",
        address: {
            street: "5801 Long Prairie Road, Suite 750",
            city: "Flower Mound",
            state: "TX",
            zip: "75028"
        },
        phone: "(281) 612-8508",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "0ded6f7e-dae0-4e18-8442-f4e817ca395e",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_42_centerra",
        slug: "centerra",
        name: "Massage Heights Centerra",
        address: {
            street: "5865 Sky Pond Drive, Suite G112",
            city: "Loveland",
            state: "CO",
            zip: "80538"
        },
        phone: "(970) 410-2911",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "227df5fa-0853-4be2-8a44-f6455ac73db8",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_43_san-felipe-voss",
        slug: "san-felipe-voss",
        name: "Massage Heights San Felipe Voss",
        address: {
            street: "1415 South Voss Road, Suite 150",
            city: "Houston",
            state: "TX",
            zip: "77057"
        },
        phone: "(713) 960-4659",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "406efd03-39e0-495b-bfc2-496bcfc74d1d",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
        ]
    },
    {
        id: "loc_44_sea-girt",
        slug: "sea-girt",
        name: "Massage Heights Sea Girt",
        address: {
            street: "2157 Route 35, Suite 1B",
            city: "Sea Girt",
            state: "NJ",
            zip: "08750"
        },
        phone: "(732) 523-1807",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "992b05af-e95d-4be5-88bc-c887e66f4625",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_45_champions-village",
        slug: "champions-village",
        name: "Massage Heights Champions Village",
        address: {
            street: "5403 Farm to Market 1960 Road West,, Suite A",
            city: "Houston",
            state: "TX",
            zip: "77069"
        },
        phone: "(281) 324-8842",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "f6f3550a-02b6-43ba-ae4e-07442ce6f9cf",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_46_shadow-creek",
        slug: "shadow-creek",
        name: "Massage Heights Shadow Creek",
        address: {
            street: "2810 Business Center Drive, Suite 118",
            city: "Pearland",
            state: "TX",
            zip: "77584"
        },
        phone: "(281) 688-2496",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "b0ccb861-2e8f-4ee2-b0ef-2d8b305bd342",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_47_shavano-park",
        slug: "shavano-park",
        name: "Massage Heights Shavano Park",
        address: {
            street: "16635 Huebner Road, Suite 102",
            city: "San Antonio",
            state: "TX",
            zip: "78248"
        },
        phone: "(210) 987-8351",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "373e2e98-cac7-496d-97fd-672c8a9c7490",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_48_chino-hills",
        slug: "chino-hills",
        name: "Massage Heights Chino Hills",
        address: {
            street: "13925 City Center Drive, Suite 2043",
            city: "Chino Hills",
            state: "CA",
            zip: "91709"
        },
        phone: "(909) 810-2899",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "14482319-f79c-481a-8dbf-24654c630d72",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_49_south-pointe-plaza",
        slug: "south-pointe-plaza",
        name: "Massage Heights South Pointe Plaza",
        address: {
            street: "10420 South Eastern Avenue, Suite 110",
            city: "Henderson",
            state: "NV",
            zip: "89052"
        },
        phone: "(702) 766-6220",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "581cabd3-acd7-43ca-a28f-62342190519d",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
        ]
    },
    {
        id: "loc_50_southlake",
        slug: "southlake",
        name: "Massage Heights Southlake",
        address: {
            street: "100 West Southlake Boulevard, Suite 175",
            city: "Southlake",
            state: "TX",
            zip: "76092"
        },
        phone: "(817) 697-2740",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "f556470d-2cc0-425a-bd02-dc65b357f371",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_51_cinco-ranch",
        slug: "cinco-ranch",
        name: "Massage Heights Cinco Ranch",
        address: {
            street: "6501 South Fry Road, Suite 900",
            city: "Katy",
            state: "TX",
            zip: "77494"
        },
        phone: "(281) 816-6991",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "dc993a84-bebc-4dab-ae4f-2555d105617d",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_52_southpark-meadows",
        slug: "southpark-meadows",
        name: "Massage Heights Southpark Meadows",
        address: {
            street: "9600 South Interstate 35 Frontage Road, Suite D-200",
            city: "Austin",
            state: "TX",
            zip: "78748"
        },
        phone: "(512) 645-1721",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "477960e2-af50-456b-b236-505d3f7fd707",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_53_spring-branch-bulverde",
        slug: "spring-branch-bulverde",
        name: "Massage Heights Spring Branch Bulverde",
        address: {
            street: "286 Singing Oaks, Suite 101",
            city: "Spring Branch",
            state: "TX",
            zip: "78070"
        },
        phone: "(830) 420-0540",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "d22a7af5-b61a-4047-b480-64b58a35704d",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_54_college-metcalf-plaza",
        slug: "college-metcalf-plaza",
        name: "Massage Heights College Metcalf Plaza",
        address: {
            street: "11008 Metcalf Avenue, ",
            city: "Overland Park",
            state: "KS",
            zip: "66210"
        },
        phone: "(913) 521-8233",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "7b672bfc-b383-4f50-be33-48481309a3b2",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_55_spring-creek",
        slug: "spring-creek",
        name: "Massage Heights Spring Creek",
        address: {
            street: "3550 Rayford Road, Suite 180",
            city: "Spring",
            state: "TX",
            zip: "77386"
        },
        phone: "(832) 900-7222",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "60f86091-a45c-40c3-af64-e86527410d50",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_56_crocker-park",
        slug: "crocker-park",
        name: "Massage Heights Crocker Park",
        address: {
            street: "143 Crocker Park Boulevard, ",
            city: "Westlake",
            state: "OH",
            zip: "44145"
        },
        phone: "(440) 336-8429",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "27a1566b-c15e-4657-b90f-8cad82e721d1",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_57_stone-oak",
        slug: "stone-oak",
        name: "Massage Heights Stone Oak",
        address: {
            street: "523 Med Court, Suite 101 ",
            city: "San Antonio",
            state: "TX",
            zip: "78258"
        },
        phone: "(210) 361-7706",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "aed515fd-dbfd-4170-996c-1b667d1c28af",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_58_cross-creek",
        slug: "cross-creek",
        name: "Massage Heights Cross Creek",
        address: {
            street: "27120 Fulshear Bend Drive, Ste 800",
            city: "Katy",
            state: "TX",
            zip: "77494"
        },
        phone: "(832) 981-5668",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "04fc8893-fd60-455f-8add-686da75567b9",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_59_stonebridge-ranch",
        slug: "stonebridge-ranch",
        name: "Massage Heights Stonebridge Ranch",
        address: {
            street: "6150 Eldorado Parkway, Suite 160",
            city: "McKinney",
            state: "TX",
            zip: "75070"
        },
        phone: "(972) 694-6863",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "ba53b490-1142-46bd-990c-343621818a8a",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
        ]
    },
    {
        id: "loc_60_stonecrest",
        slug: "stonecrest",
        name: "Massage Heights Stonecrest",
        address: {
            street: "7926-B Rea Road, ",
            city: "Charlotte",
            state: "NC",
            zip: "28277"
        },
        phone: "(704) 741-8650",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "91defbe1-0df6-440f-b7a3-778072684740",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_61_cypress-towne-center",
        slug: "cypress-towne-center",
        name: "Massage Heights Cypress Towne Center",
        address: {
            street: "25845 Northwest Freeway, Suite 1086-B",
            city: "Cypress",
            state: "TX",
            zip: "77429"
        },
        phone: "(832) 895-7816",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "3855eb15-bd2b-4bf8-a332-753579bd3e69",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_62_strongsville",
        slug: "strongsville",
        name: "Massage Heights The Greens at Strongsville",
        address: {
            street: "18240 Royalton Road, ",
            city: "Strongsville",
            state: "OH",
            zip: "44136"
        },
        phone: "(440) 530-9060",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "33b0458d-398f-4692-b780-fd79b0066f86",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_63_summerwood",
        slug: "summerwood",
        name: "Massage Heights Summerwood",
        address: {
            street: "14243 E Sam Houston, Pkwy N Suite 600",
            city: "Houston",
            state: "TX",
            zip: "77044"
        },
        phone: "(281) 990-4651",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "e3a7d15e-5208-4178-a089-917bbdda9919",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_64_decatur",
        slug: "decatur",
        name: "Massage Heights Decatur",
        address: {
            street: "2570 Blackmon Drive, Suite 340",
            city: "Decatur",
            state: "GA",
            zip: "30033"
        },
        phone: "(404) 948-5807",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "bb5da0f0-7ada-4bac-b783-7a3babdbffd7",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
        ]
    },
    {
        id: "loc_65_summit-fair",
        slug: "summit-fair",
        name: "Massage Heights Summit Fair",
        address: {
            street: "970 Northwest Blue Parkway, ",
            city: "Lee's Summit",
            state: "MO",
            zip: "64086"
        },
        phone: "(816) 677-6465",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "18642631-57c7-494c-afa1-adaf7762e167",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_66_briargate",
        slug: "briargate",
        name: "Massage Heights Briargate",
        address: {
            street: "9288 Forest Bluffs View, ",
            city: "Colorado Springs",
            state: "CO",
            zip: "80920"
        },
        phone: "(719) 259-3092",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "643e97a3-6379-4228-8e5a-c1609ff613aa",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_67_tiffany-springs",
        slug: "tiffany-springs",
        name: "Massage Heights Tiffany Springs",
        address: {
            street: "9028 Northwest Skyview Avenue, ",
            city: "Kansas City",
            state: "MO",
            zip: "64154"
        },
        phone: "(816) 653-4237",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "dc54054d-efdb-4530-9fa9-b38222bb277b",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_68_delray-place",
        slug: "delray-place",
        name: "Massage Heights Delray Place",
        address: {
            street: "420 East Linton Boulevard, Suite 804",
            city: "Delray Beach",
            state: "FL",
            zip: "33483"
        },
        phone: "(561) 220-3849",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "87b4675f-4c6f-4954-a461-4b8932067a4f",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_69_brookhaven",
        slug: "brookhaven",
        name: "Massage Heights Brookhaven",
        address: {
            street: "305 Brookhaven Avenue, Suite B1160",
            city: "Atlanta",
            state: "GA",
            zip: "30319"
        },
        phone: "(404) 800-4777",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "17f63b4a-6df7-4eb3-8446-088cab00f844",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_70_towne-lake",
        slug: "towne-lake",
        name: "Massage Heights Towne Lake",
        address: {
            street: "9935 Barker Cypress Rd, Suite 135",
            city: "Cypress",
            state: "TX",
            zip: "77433"
        },
        phone: "(832) 463-4684",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "256872e9-46fb-4050-9981-c97e34d7e258",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_71_dublin-commons",
        slug: "dublin-commons",
        name: "Massage Heights Dublin Commons",
        address: {
            street: "5925 Dublin Boulevard, Suite 130",
            city: "Colorado Springs",
            state: "CO",
            zip: "80923"
        },
        phone: "(719) 259-3996",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "b66e6e58-8caa-44b3-ba9c-d9b853cc38a8",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_72_tpc-parkway",
        slug: "tpc-parkway",
        name: "Massage Heights TPC Parkway",
        address: {
            street: "22106 US Highway 281 North, Suite 104",
            city: "San Antonio",
            state: "TX",
            zip: "78258"
        },
        phone: "(210) 880-1562",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "513f39a7-77d0-4d81-b2db-dcc15dbaae6f",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_73_vanderbilt",
        slug: "vanderbilt",
        name: "Massage Heights Vanderbilt",
        address: {
            street: "3003 West Holcombe Boulevard, Suite A",
            city: "Houston",
            state: "TX",
            zip: "77025"
        },
        phone: "(281) 864-3552",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "ce695393-5b93-44a3-bf42-5e63e160330c",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_74_edgewood",
        slug: "edgewood",
        name: "Massage Heights Edgewood",
        address: {
            street: "4201 42nd Street Northeast, Suite 150",
            city: "Cedar Rapids",
            state: "IA",
            zip: "52402"
        },
        phone: "(319) 284-8726",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "63769265-f342-466e-bbc5-52188faa54d6",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_75_victory-lakes",
        slug: "victory-lakes",
        name: "Massage Heights Victory Lakes",
        address: {
            street: "2630 Gulf Freeway South, Suite E",
            city: "League City",
            state: "TX",
            zip: "77573"
        },
        phone: "(832) 702-8863",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "7366f63c-2f39-405b-b997-fb7480311e64",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_76_vintage-park",
        slug: "vintage-park",
        name: "Massage Heights Vintage Park",
        address: {
            street: "134 Vintage Park Boulevard, Suite D",
            city: "Houston",
            state: "TX",
            zip: "77070"
        },
        phone: "(832) 720-7540",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "3d77892b-9d51-426b-a36a-cfef43efe9c5",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_77_el-dorado-marketplace",
        slug: "el-dorado-marketplace",
        name: "Massage Heights El Dorado Marketplace",
        address: {
            street: "11955 Dallas Parkway, Suite 900",
            city: "Frisco",
            state: "TX",
            zip: "75034"
        },
        phone: "(972) 853-4076",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "50842a3c-b8e8-4da3-8a98-9a6346408ad6",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_78_ward-parkway",
        slug: "ward-parkway",
        name: "Massage Heights Ward Parkway",
        address: {
            street: "8600 Ward Parkway, Suite 2115",
            city: "Kansas City",
            state: "MO",
            zip: "64114"
        },
        phone: "(816) 693-2237",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "5b5403dd-916d-47f3-bb85-70d3b99be568",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_79_washington-heights",
        slug: "washington-heights",
        name: "Massage Heights Washington Heights",
        address: {
            street: "103 Yale Street, Suite 700",
            city: "Houston",
            state: "TX",
            zip: "77007"
        },
        phone: "(713) 864-2403",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "d7dacef0-f066-4938-b229-d2394a97bf89",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_80_pasadena",
        slug: "pasadena",
        name: "Massage Heights Fairway Centre",
        address: {
            street: "5661 Fairmont Parkway, Suite 100",
            city: "Pasadena",
            state: "TX",
            zip: "77505"
        },
        phone: "(832) 906-4299",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "7b141397-9390-4f53-876e-ea60ce578f96",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_81_west-des-moines",
        slug: "west-des-moines",
        name: "Massage Heights West Des Moines",
        address: {
            street: "640 South 50th Street, Suite 1130",
            city: "West Des Moines",
            state: "IA",
            zip: "50265"
        },
        phone: "(515) 631-5041",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "249dcd0a-e977-4b0e-966e-1451a588cbb6",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_82_folsom",
        slug: "folsom",
        name: "Massage Heights Folsom",
        address: {
            street: "230 Palladio Parkway, Suite 1229",
            city: "Folsom",
            state: "CA",
            zip: "95630"
        },
        phone: "(916) 295-6974",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "e8665ed8-0132-478b-97d7-de55232b92db",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_83_fishers-district",
        slug: "fishers-district",
        name: "Massage Heights Fishers District",
        address: {
            street: "9705 Fishers District Drive, Suite 710",
            city: "Fishers",
            state: "IN",
            zip: "46037"
        },
        phone: "(317) 830-3157",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "77e17938-a6fb-4546-b50d-ac2e51b3d1e3",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_84_front-range-village",
        slug: "front-range-village",
        name: "Massage Heights Front Range Village",
        address: {
            street: "2912 Council Tree Avenue, Suite 106",
            city: "Fort Collins",
            state: "CO",
            zip: "80525"
        },
        phone: "(970) 410-3174",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "e0515962-4622-4e14-8816-049aac22a178",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_85_boerne",
        slug: "boerne",
        name: "Massage Heights Boerne",
        address: {
            street: "1560 River Road, Suite 105",
            city: "Boerne",
            state: "TX",
            zip: "78006"
        },
        phone: "(830) 215-4098",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "dd85e8a1-a801-47a9-bfcb-b7566abfdfdf",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_86_north-thornton",
        slug: "north-thornton",
        name: "Massage Heights North Thornton",
        address: {
            street: "14286 Lincoln Street, ",
            city: "Thornton",
            state: "CO",
            zip: "80023"
        },
        phone: "(720) 605-5769",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "3d0d9e70-2acc-4074-848e-8b54f0d72e11",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_87_friendswood",
        slug: "friendswood",
        name: "Heights Wellness Retreat Friendswood",
        address: {
            street: "303 West Parkwood Avenue, ",
            city: "Friendswood",
            state: "TX",
            zip: "77546"
        },
        phone: "(281) 595-8410",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "44813e8d-49e0-4bd8-a73f-312314d4b727",
        locationType: 'wellness-retreat',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
            'tech-cryotherapy',
            'tech-infrared-sauna',
            'tech-red-light',
            'tech-halotherapy',
            'tech-lymphatic',
        ]
    },
    {
        id: "loc_88_addison",
        slug: "addison",
        name: "Massage Heights Addison",
        address: {
            street: "5290 Belt Line Road, Suite 122B",
            city: "Dallas",
            state: "TX",
            zip: "75254"
        },
        phone: "(972) 833-8167",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "1dabb049-4602-48e7-a752-1cfe90e62725",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
        ]
    },
    {
        id: "loc_89_green-valley",
        slug: "green-valley",
        name: "Massage Heights Schertz",
        address: {
            street: "3820 Farm to Market Road 3009, Suite 120",
            city: "Schertz",
            state: "TX",
            zip: "78154"
        },
        phone: "(210) 361-5129",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "1a5347a1-f5c8-4c95-80bb-035ba2f1d026",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_90_dripping-springs",
        slug: "dripping-springs",
        name: "Massage Heights Dripping Springs",
        address: {
            street: "12680 W. US 290, Suite 140",
            city: "Austin",
            state: "TX",
            zip: "78737"
        },
        phone: "(512) 995-7925",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "c5f6652b-f946-4f33-bbab-1160c79a63e7",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
        ]
    },
    {
        id: "loc_91_gulf-coast-town-center",
        slug: "gulf-coast-town-center",
        name: "Massage Heights Gulf Coast Town Center",
        address: {
            street: "9902 Gulf Coast Main Street, Suite 105",
            city: "Fort Myers",
            state: "FL",
            zip: "33913"
        },
        phone: "(239) 319-4198",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "55bed4ee-005d-4ff8-84f3-d493215ff071",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_92_lakewood",
        slug: "lakewood",
        name: "Massage Heights Lakewood",
        address: {
            street: "6465 East Mockingbird Lane, Suite 370, ",
            city: "Dallas",
            state: "TX",
            zip: "75214"
        },
        phone: "(469) 809-1645",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "6356f854-fbef-47b5-8823-309534f3804a",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_93_kingston",
        slug: "kingston",
        name: "Massage Heights Kingston",
        address: {
            street: "1204 Ulster Avenue, Suite #2",
            city: "Kingston",
            state: "NY",
            zip: "12401"
        },
        phone: "(845) 203-2555",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "a6fcb964-31a9-4aa5-bdb5-54b5b3443290",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_94_gunbarrel-road",
        slug: "gunbarrel-road",
        name: "Massage Heights Gunbarrel Road",
        address: {
            street: "1925 Gunbarrel Road, Suite 113",
            city: "Chattanooga",
            state: "TN",
            zip: "37421"
        },
        phone: "(423) 436-7632",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "6c4626d5-1664-436b-a823-ee8e165e3aa1",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_95_encinitas",
        slug: "encinitas",
        name: "Massage Heights Encinitas Marketplace",
        address: {
            street: "130 N. El Camino Real, Suite 5",
            city: "Encinitas",
            state: "CA",
            zip: "92024"
        },
        phone: "(760) 659-7500",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "7d2a749a-3112-412c-9316-251a151e0d98",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_96_hammock-cove",
        slug: "hammock-cove",
        name: "Massage Heights Hammock Cove",
        address: {
            street: "4525 Thomasson Drive, Suite 101",
            city: "Naples",
            state: "FL",
            zip: "34112"
        },
        phone: "(239) 558-0664",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "7a40bc79-fbd0-42c8-87f4-fcdb90dabbfe",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_97_ingersoll",
        slug: "ingersoll",
        name: "Massage Heights Ingersoll",
        address: {
            street: "3708 Ingersoll Avenue, ",
            city: "Des Moines",
            state: "IA",
            zip: "50312"
        },
        phone: "(515) 420-0296",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "46ebc9b2-5e6c-44ab-bf9d-e6fdd7900bb1",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_98_sherman-oaks",
        slug: "sherman-oaks",
        name: "Massage Heights Sherman Oaks",
        address: {
            street: "14652 Ventura Boulevard, Suite 100",
            city: "Sherman Oaks",
            state: "CA",
            zip: "91403"
        },
        phone: "(818) 408-4783",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "75054c98-9de5-48e8-b83d-ea9d0be1d7ee",
        locationType: 'standard',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
        ]
    },
    {
        id: "loc_99_porter-ranch",
        slug: "porter-ranch",
        name: "Heights Wellness Retreat Porter Ranch",
        address: {
            street: "19765 Rinaldi Street, Suite A",
            city: "Porter Ranch",
            state: "CA",
            zip: "91326"
        },
        phone: "(818) 626-3598",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "b68e7d46-531d-4b8f-842e-ecbda2b22b1c",
        locationType: 'wellness-retreat',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
            'tech-cryotherapy',
            'tech-infrared-sauna',
            'tech-red-light',
            'tech-halotherapy',
            'tech-lymphatic',
        ]
    },
    {
        id: "loc_100_cypress-waters",
        slug: "cypress-waters",
        name: "Heights Wellness Retreat of Cypress Waters",
        address: {
            street: "3001 Olympus Blvd, Suite 200",
            city: "Coppell",
            state: "TX",
            zip: "75019"
        },
        phone: "(972) 787-1240",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "eadb1a7e-7843-4abf-9f43-2911b212133f",
        locationType: 'wellness-retreat',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
            'tech-cryotherapy',
            'tech-infrared-sauna',
            'tech-red-light',
            'tech-halotherapy',
            'tech-lymphatic',
        ]
    },
    {
        id: "loc_101_uncommons",
        slug: "uncommons",
        name: "Heights Wellness Retreat UnCommons",
        address: {
            street: "6887 Helen Toland St, Ste 120",
            city: "Las Vegas",
            state: "NV",
            zip: "89113"
        },
        phone: "(725) 425-4336",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "e6a6b3fc-bf95-47a2-a266-8a2410c0d621",
        locationType: 'wellness-retreat',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
            'tech-cryotherapy',
            'tech-infrared-sauna',
            'tech-red-light',
            'tech-halotherapy',
            'tech-lymphatic',
        ]
    },
    {
        id: "loc_102_holly-springs",
        slug: "holly-springs",
        name: "Heights Wellness Retreat Holly Springs",
        address: {
            street: "3125 McChesney Hill Loop, Suites 3121 and 3125",
            city: "Holly Springs",
            state: "NC",
            zip: "27540"
        },
        phone: "(919) 351-6674",
        coordinates: { lat: 0, lng: 0 },
        features: ["Couples Suites", "Elevated Facials"],
        images: {
            hero: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
            interior: [
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
            ]
        },
        zenoti_center_id: "9e0c34a8-4ba7-4462-8984-ca829bf7d834",
        locationType: 'wellness-retreat',
        availableServiceIds: [
            'massage-swedish',
            'massage-deep-tissue',
            'massage-prenatal',
            'massage-couples',
            'facial-essential',
            'facial-anti-aging',
            'facial-clear-skin',
            'massage-sports',
            'facial-hydrafacial',
            'tech-cryotherapy',
            'tech-infrared-sauna',
            'tech-red-light',
            'tech-halotherapy',
            'tech-lymphatic',
        ]
    },
];
