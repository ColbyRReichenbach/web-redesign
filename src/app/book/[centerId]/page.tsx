import BookingPageClient from '@/components/pages/BookingPageClient';
import { mockLocations } from '@/data/mockLocations';

export async function generateStaticParams() {
    return mockLocations.map((loc) => ({
        centerId: loc.zenoti_center_id,
    }));
}

export default async function Page({ params }: { params: Promise<{ centerId: string }> }) {
    const { centerId } = await params;
    return <BookingPageClient centerId={centerId} />;
}
