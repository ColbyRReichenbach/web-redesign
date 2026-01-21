export type ServiceCategory = 'massage' | 'facial' | 'tech';

export interface Service {
    id: string;
    slug: string;
    title: string;
    category: ServiceCategory;
    shortDescription: string;
    fullDescription: string;
    benefits: string[];
    aesthetic: 'warm' | 'cool'; // 'warm' for Touch, 'cool' for Tech
    image: string; // High quality service image URL
}

export interface MembershipTier {
    id: string;
    title: string;
    priceTagline?: string;
    description: string;
    features: string[];
    recommendedFor: string;
}

export const services: Service[] = [
    // Massage Therapy (Touch -> Warm Aesthetic)
    {
        id: 'massage-swedish',
        slug: 'swedish-massage',
        title: 'Swedish Massage',
        category: 'massage',
        shortDescription: 'The foundation of relaxation using long, gliding strokes.',
        fullDescription: 'Our classic Swedish Massage uses long, flowing strokes to improve circulation, ease muscle tension, and promote a deep sense of relaxation. Perfect for first-time guests or those seeking stress relief.',
        benefits: ['Improves circulation', 'Reduces physical and emotional stress', 'Promotes better sleep'],
        aesthetic: 'warm',
        image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: 'massage-deep-tissue',
        slug: 'deep-tissue-massage',
        title: 'Deep Tissue Massage',
        category: 'massage',
        shortDescription: 'Targeted pressure to release chronic tension and knots.',
        fullDescription: 'Deep Tissue Massage focuses on the deeper layers of muscle and connective tissue. Using slower strokes and deeper pressure, it targets specific areas of tension and pain to restore mobility.',
        benefits: ['Relieves chronic muscle pain', 'Breaks up scar tissue', 'Increases range of motion'],
        aesthetic: 'warm',
        image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: 'massage-sports',
        slug: 'sports-massage',
        title: 'Sports Massage',
        category: 'massage',
        shortDescription: 'Performance-focused therapy for recovery and range of motion.',
        fullDescription: 'Designed for athletes and active individuals, Sports Massage combines stretching and targeted pressure to prevent injuries, improve flexibility, and speed up recovery times.',
        benefits: ['Enhances athletic performance', 'Reduces risk of injury', 'Accelerates muscle recovery'],
        aesthetic: 'warm',
        image: 'https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: 'massage-prenatal',
        slug: 'prenatal-massage',
        title: 'Prenatal Massage',
        category: 'massage',
        shortDescription: 'Gentle, safe therapy for expectant mothers.',
        fullDescription: 'A nurturing massage tailored specifically for the needs of pregnant women. It helps reduce pregnancy-related discomforts like back pain and swelling while promoting relaxation for both mom and baby.',
        benefits: ['Reduces back and joint pain', 'Decreases swelling (edema)', 'Reduces stress and anxiety'],
        aesthetic: 'warm',
        image: 'https://images.unsplash.com/photo-1531300185372-b7cbe2eddf0b?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: 'massage-couples',
        slug: 'couples-massage',
        title: 'Couples Massage',
        category: 'massage',
        shortDescription: 'A shared relaxation experience in a private suite.',
        fullDescription: 'Enjoy a side-by-side massage experience in our private couples suite. Perfect for partners, friends, or family members looking to relax and reconnect together.',
        benefits: ['Shared bonding experience', 'Simultaneous relaxation', 'Private and exclusive setting'],
        aesthetic: 'warm',
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1000',
    },

    // Facial Therapy (Touch -> Warm Aesthetic)
    {
        id: 'facial-essential',
        slug: 'essential-facial',
        title: 'Essential Facial',
        category: 'facial',
        shortDescription: 'A deep cleanse and maintenance treatment for healthy skin.',
        fullDescription: 'The Essential Facial is a customized treatment designed to maintain healthy, radiant skin. It includes deep cleansing, exfoliation, and extractions to leave your skin feeling refreshed and balanced.',
        benefits: ['Deeply cleanses pores', 'Restores skin hydration', 'Improves skin texture'],
        aesthetic: 'warm',
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: 'facial-anti-aging',
        slug: 'anti-aging-facial',
        title: 'Anti-Aging Facial',
        category: 'facial',
        shortDescription: 'Targeted treatment to reduce fine lines and boost elasticity.',
        fullDescription: 'Combat the signs of aging with this rejuvenating facial. We use potent ingredients and techniques to stimulate collagen production, smooth fine lines, and firm the skin.',
        benefits: ['Reduces appearance of wrinkles', 'Firms and plumps skin', 'Brightens complexion'],
        aesthetic: 'warm',
        image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: 'facial-clear-skin',
        slug: 'clear-skin-facial',
        title: 'Clear Skin Facial',
        category: 'facial',
        shortDescription: 'Purifying treatment focused on acne reduction.',
        fullDescription: 'Designed for acne-prone or congested skin, this facial focuses on deep pore cleansing and inflammation reduction. It helps control breakouts and promotes a clearer, healthier complexion.',
        benefits: ['Reduces acne and breakouts', 'Controls excess oil', 'Soothes inflammation'],
        aesthetic: 'warm',
        image: 'https://images.unsplash.com/photo-1556760544-74068565f05c?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: 'facial-hydrafacial',
        slug: 'hydrafacial',
        title: 'HydraFacial',
        category: 'facial',
        shortDescription: 'Premium medical-grade resurfacing: Cleanse, Extract, Hydrate.',
        fullDescription: 'The HydraFacial is a non-invasive, multi-step treatment that combines the benefits of hydra-dermabrasion, a chemical peel, and automated extractions. It delivers instant, long-lasting results with no downtime.',
        benefits: ['Instant glow and hydration', 'Pain-free extractions', 'Improves skin tone and texture'],
        aesthetic: 'warm',
        image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=1000',
    },

    // Wellness Tech (Tech -> Cool Aesthetic)
    {
        id: 'tech-cryotherapy',
        slug: 'cryotherapy',
        title: 'Cryotherapy',
        category: 'tech',
        shortDescription: 'Cold therapy to reduce inflammation and boost metabolism.',
        fullDescription: 'Step into our cryotherapy chamber for a brief exposure to sub-zero temperatures. This innovative therapy triggers the body\'s natural healing processes, reducing inflammation and boosting energy.',
        benefits: ['Reduces systemic inflammation', 'Boosts metabolism', 'Accelerates muscle recovery'],
        aesthetic: 'cool',
        image: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: 'tech-infrared-sauna',
        slug: 'infrared-sauna',
        title: 'Infrared Sauna',
        category: 'tech',
        shortDescription: 'Deep heat therapy for detoxification and relaxation.',
        fullDescription: 'Unlike traditional saunas, infrared saunas use light to create heat that penetrates deep into the body. This promotes intense sweating, detoxification, and deep muscle relaxation at a more comfortable temperature.',
        benefits: ['Promotes detoxification', 'Improves cardiovascular health', 'Relieves joint pain'],
        aesthetic: 'cool',
        image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: 'tech-red-light',
        slug: 'red-light-therapy',
        title: 'Red Light Therapy',
        category: 'tech',
        shortDescription: 'LED light exposure to boost collagen and repair tissue.',
        fullDescription: 'Red Light Therapy uses specific wavelengths of light to stimulate cellular regeneration. It is effective for improving skin health, reducing pain, and accelerating wound healing.',
        benefits: ['Stimulates collagen production', 'Reduces skin inflammation', 'Aids in tissue repair'],
        aesthetic: 'cool',
        image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: 'tech-halotherapy',
        slug: 'halotherapy',
        title: 'Halotherapy',
        category: 'tech',
        shortDescription: 'Dry salt therapy to improve respiratory health.',
        fullDescription: 'Breathe in micro-particles of dry salt in our salt room. This natural therapy helps clear the respiratory system, improve lung function, and can also benefit skin conditions.',
        benefits: ['Clears respiratory passages', 'Improves lung function', 'Alleviates skin conditions'],
        aesthetic: 'cool',
        image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: 'tech-lymphatic',
        slug: 'lymphatic-drainage',
        title: 'Lymphatic Drainage',
        category: 'tech',
        shortDescription: 'Compression therapy to detoxify the lymphatic system.',
        fullDescription: 'Using automated compression suits or manual techniques, this therapy facilitates the movement of lymph fluids, helping the body eliminate toxins and reduce water retention.',
        benefits: ['Reduces swelling and bloating', 'Boosts immune system', 'Detoxifies the body'],
        aesthetic: 'cool',
        image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=1000',
    },
];

export const memberships: MembershipTier[] = [
    {
        id: 'tier-essential',
        title: 'Essential',
        description: 'The foundation of a wellness routine.',
        features: [
            '1 Custom Massage (60m) OR Facial (60m) per month',
            'Rollover unused credits',
            'Member rates for additional services',
        ],
        recommendedFor: 'Monthly Maintenance',
    },
    {
        id: 'tier-limitless',
        title: 'Limitless',
        description: 'Ultimate recovery for the modern athlete.',
        features: [
            'Unlimited access to Wellness Tech',
            'Red Light, Cryo, Sauna, & more',
            'Daily usage permitted',
        ],
        recommendedFor: 'Bio-hackers & Recovery',
    },
    {
        id: 'tier-complete',
        title: 'Complete',
        description: 'The total holistic retreat experience.',
        features: [
            'Everything in Essential (1 Service/mo)',
            'Everything in Limitless (Unlimited Tech)',
            'Priority booking status',
        ],
        recommendedFor: 'Total Wellness',
    },
];
