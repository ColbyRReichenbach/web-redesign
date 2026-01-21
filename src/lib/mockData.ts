export const CENTER_ID = 'dcd7f20e-c6ab-412b-827f-0d3fd3b49fc9';

export interface SubCategory {
    Id: string;
    Name: string;
    ServiceCount: number;
}

export interface Category {
    Id: string;
    Name: string;
    SubCategories?: SubCategory[];
}

export interface Service {
    Id: string;
    Name: string;
    Description?: string;
    Price: number;
    SalePrice?: number;
    Duration: number; // in minutes
    CategoryId: string;
    IsIntroductory?: boolean;
}

export const MOCK_CATEGORIES: Category[] = [
    {
        Id: 'cat-1',
        Name: 'First-Time Guest',
        SubCategories: [
            { Id: 'sub-1', Name: 'First Time Guest', ServiceCount: 3 }, // Renamed sub-cat to match UI
        ]
    },
    {
        Id: 'cat-2',
        Name: 'Personalized Massage',
        SubCategories: [
            { Id: 'sub-3', Name: 'Personalized Massage', ServiceCount: 3 },
        ]
    },
    {
        Id: 'cat-3',
        Name: 'Therapeutic Facial',
        SubCategories: [
            { Id: 'sub-4', Name: 'Therapeutic Facial', ServiceCount: 3 },
        ]
    }
];

export const MOCK_SERVICES: Service[] = [
    // First Time Guests
    {
        Id: 'svc-1',
        Name: '60 Minute Massage',
        Price: 159.99,
        SalePrice: 99.99,
        Duration: 60,
        CategoryId: 'sub-1',
        IsIntroductory: true,
        Description: '*Introductory rate valid for first-time Guests only.'
    },
    {
        Id: 'svc-2',
        Name: '90 Minute Massage',
        Price: 229.99,
        SalePrice: 149.99,
        Duration: 90,
        CategoryId: 'sub-1',
        IsIntroductory: true,
        Description: '*Introductory rate valid for first-time Guests only.'
    },
    {
        Id: 'svc-3',
        Name: '60 Minute Facial',
        Price: 139.99,
        SalePrice: 89.99,
        Duration: 60,
        CategoryId: 'sub-1', // Moved to same sub-cat based on UI observation implies they might be together or separate tabs?
        // Actually the UI had tabs "First-Time Guest" -> "Massages" / "Facials" maybe?
        // Let's stick to the extracted structure if possible.
        IsIntroductory: true,
        Description: '*Introductory rate valid for first-time Guests only.'
    },
    // Personalized Massage
    {
        Id: 'svc-4',
        Name: '60 Minute Massage',
        Price: 159.99,
        Duration: 60,
        CategoryId: 'sub-3'
    },
    {
        Id: 'svc-5',
        Name: '90 Minute Massage',
        Price: 229.99,
        Duration: 90,
        CategoryId: 'sub-3'
    }
];

export interface MembershipPlan {
    Id: string;
    Name: string;
    Price: number;
    Frequency: string;
}

export interface PackageItem {
    Id: string;
    Name: string;
    Price: number;
}

export const MOCK_MEMBERSHIPS: MembershipPlan[] = [
    { Id: 'mem-1', Name: 'Path 1 - Monthly Restore', Price: 99.99, Frequency: 'Monthly' },
    { Id: 'mem-2', Name: 'Path 2 - Unlimited Technology', Price: 140.00, Frequency: 'Monthly' },
    { Id: 'mem-3', Name: 'Heights Legacy Club Path 3 - Elite Wellness', Price: 209.99, Frequency: 'Monthly' },
];

export const MOCK_PACKAGES: PackageItem[] = [
    { Id: 'pkg-1', Name: 'Day Pass', Price: 75.00 },
];

export const GIFT_CARD_AMOUNTS = [75, 100, 150];
