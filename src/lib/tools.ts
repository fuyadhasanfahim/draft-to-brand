import { IconCalculator, IconClipboardCheck, type IconProps } from '@tabler/icons-react';
import type { ComponentType } from 'react';

export type Tool = {
    slug: string;
    title: string;
    summary: string;
    /** One line for the navbar menu */
    short: string;
    icon: ComponentType<IconProps>;
    category: string;
};

export const tools: Tool[] = [
    {
        slug: 'pricing-calculator',
        title: 'Product Pricing Calculator',
        summary:
            'Put in your product cost, delivery, return rate and margin. You get the price to sell at, and the most you can pay for one sale in ads and still make a profit.',
        short: 'The price to sell at, and the most an ad sale can cost you.',
        icon: IconCalculator,
        category: 'E-commerce',
    },
    {
        slug: 'brand-audit-checklist',
        title: 'Brand Audit Checklist',
        summary:
            'Answer 15 questions about your page, content, ads and how much people trust you. You get a score out of 100 and see your weakest areas.',
        short: '15 questions, one score and your weakest areas.',
        icon: IconClipboardCheck,
        category: 'Branding',
    },
];
