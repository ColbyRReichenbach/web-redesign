import ServicePageClient from '@/components/pages/ServicePageClient';
import { services } from '@/data/services';

export async function generateStaticParams() {
    return services.map((service) => ({
        slug: service.slug,
    }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    return <ServicePageClient slug={slug} />;
}
