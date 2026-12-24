import type { ComponentType } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/shared/container';
import { PageHero } from '@/components/shared/page-hero';
import { tools } from '@/lib/tools';
import { pageMetadata } from '@/lib/metadata';
import { PricingCalculator } from '@/components/tools/pricing-calculator';
import { BrandAuditChecklist } from '@/components/tools/brand-audit-checklist';

const toolComponents: Record<string, ComponentType> = {
    'pricing-calculator': PricingCalculator,
    'brand-audit-checklist': BrandAuditChecklist,
};

type Props = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const tool = tools.find((t) => t.slug === slug);
    if (!tool) return {};

    return pageMetadata({
        title: `${tool.title} | Free Tool`,
        description: tool.summary,
        path: `/tools/${tool.slug}`,
    });
}

export default async function ToolDetailPage({ params }: Props) {
    const { slug } = await params;
    const tool = tools.find((t) => t.slug === slug);
    const ToolComponent = toolComponents[slug];

    if (!tool || !ToolComponent) {
        notFound();
    }

    return (
        <>
            <PageHero lines={[tool.title]} intro={tool.summary} />

            <section className="py-14 md:py-20">
                <Container>
                    <ToolComponent />
                </Container>
            </section>
        </>
    );
}
