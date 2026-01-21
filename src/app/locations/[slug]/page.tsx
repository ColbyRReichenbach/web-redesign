import LocationPageClient from '@/components/pages/LocationPageClient';
import { mockLocations } from '@/data/mockLocations';

export async function generateStaticParams() {
    return mockLocations.map((loc) => ({
        slug: loc.slug,
    }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    return <LocationPageClient slug={slug} />;
}
