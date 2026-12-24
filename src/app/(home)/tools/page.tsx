import Link from 'next/link';
import type { ReactNode } from 'react';
import { IconArrowUpRight } from '@tabler/icons-react';
import { Container } from '@/components/shared/container';
import { PageHero } from '@/components/shared/page-hero';
import { AuditPreview, PricePreview } from '@/components/tools/tool-previews';
import { tools } from '@/lib/tools';
import { pageMetadata } from '@/lib/metadata';
import { cn } from '@/lib/utils';

export const metadata = pageMetadata({
    title: 'Free Tools for Growing Brands',
    description:
        'A product pricing calculator and a brand audit for shops and brands in Bangladesh. Free, in English and Bangla.',
    path: '/tools',
});

const previews: Record<string, ReactNode> = {
    'pricing-calculator': <PricePreview />,
    'brand-audit-checklist': <AuditPreview />,
};

export default function ToolsPage() {
    return (
        <>
            <PageHero
                lines={['Free tools we use', 'with our own clients']}
                intro="Made for shops and brands in Bangladesh. They work in English and Bangla."
            />

            <section className="py-16 md:py-24">
                <Container className="flex flex-col gap-5">
                    {tools.map((tool, i) => {
                        const dark = i % 2 === 0;
                        return (
                            <Link
                                key={tool.slug}
                                href={`/tools/${tool.slug}`}
                                className={cn(
                                    'group grid gap-12 rounded-[28px] p-7 transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(255,49,49,0.4),0_30px_70px_-30px_rgba(255,49,49,0.55)] md:p-12 lg:grid-cols-2 lg:gap-16',
                                    dark
                                        ? 'bg-ink bg-[radial-gradient(40rem_28rem_at_100%_100%,rgba(255,49,49,0.32),transparent_70%)] text-white'
                                        : 'bg-paper',
                                )}
                            >
                                <div className="flex flex-col items-start">
                                    <h2 className="font-heading text-4xl leading-[1.02] font-bold tracking-[-0.035em] text-balance md:text-5xl">
                                        {tool.title}
                                    </h2>
                                    <p
                                        className={cn(
                                            'mt-4 mb-8 max-w-md text-lg leading-7',
                                            dark ? 'text-white/75' : 'text-muted',
                                        )}
                                    >
                                        {tool.summary}
                                    </p>
                                    <span
                                        className={cn(
                                            'mt-auto',
                                            dark ? 'btn-accent' : 'btn-primary',
                                        )}
                                    >
                                        Open the tool
                                        <IconArrowUpRight
                                            size={18}
                                            stroke={1.75}
                                            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        />
                                    </span>
                                </div>
                                <div aria-hidden className="flex items-center">
                                    {previews[tool.slug]}
                                </div>
                            </Link>
                        );
                    })}
                </Container>
            </section>
        </>
    );
}
