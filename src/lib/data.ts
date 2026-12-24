import {
    IconBrandMeta,
    IconChartBar,
    IconCode,
    IconCursorText,
    IconPaint,
    IconRocket,
    IconSearch,
    IconShare,
    IconSparkles,
    type IconProps,
} from "@tabler/icons-react";
import type { ComponentType } from "react";

export type Service = {
    slug: string;
    title: string;
    summary: string;
    icon: ComponentType<IconProps>;
    capabilities: string[];
};

export const services: Service[] = [
    {
        slug: "web-design",
        title: "Website Design & Development",
        summary:
            "Fast websites and online shops, planned around the one thing you want a visitor to do.",
        icon: IconCode,
        capabilities: [
            "Next.js Development",
            "Webflow Builds",
            "E-commerce Integration",
            "Conversion-Focused UX",
            "Page Speed Optimization",
            "Post-Launch Support",
        ],
    },
    {
        slug: "brand-identity",
        title: "Brand Identity & Strategy",
        summary:
            "We settle who you are for, what you are called and how you look, so every post, ad and page after that has something to stand on.",
        icon: IconSparkles,
        capabilities: [
            "Positioning & Naming",
            "Logo & Visual Systems",
            "Verbal Identity & Tone of Voice",
            "Brand Guidelines",
            "Competitor & Market Research",
            "Launch Toolkit",
        ],
    },
    {
        slug: "social-media",
        title: "Social Media Marketing",
        summary:
            "A month of posts planned ahead and made for each platform, with someone answering your customers.",
        icon: IconShare,
        capabilities: [
            "Channel Strategy",
            "Content Calendars",
            "Community Management",
            "Creator Partnerships",
            "Platform-Native Production",
            "Monthly Performance Reviews",
        ],
    },
    {
        slug: "content-marketing",
        title: "Content Marketing",
        summary:
            "Articles, captions and video scripts written around the questions your customers already ask.",
        icon: IconCursorText,
        capabilities: [
            "Editorial Strategy",
            "Copywriting",
            "Video Scripts",
            "Distribution Planning",
            "SEO-Aligned Publishing",
            "Content Performance Audits",
        ],
    },
    {
        slug: "seo",
        title: "Search Engine Optimization",
        summary:
            "We fix what stops search engines from reading your site, then build the pages and links that help you rank, month after month.",
        icon: IconSearch,
        capabilities: [
            "Technical SEO",
            "On-Page Optimization",
            "Programmatic Content",
            "Link Building",
            "Site Architecture",
            "Quarterly Ranking Reports",
        ],
    },
    {
        slug: "meta-ads",
        title: "Meta Ads",
        summary:
            "Facebook and Instagram campaigns. We test several ads at once, move your budget to the one that sells, and tell you every week what it did.",
        icon: IconBrandMeta,
        capabilities: [
            "Creative Strategy",
            "Testing Frameworks",
            "UGC Production",
            "Retargeting",
            "Scaling Strategy",
            "Weekly Optimization Reports",
        ],
    },
    {
        slug: "automation",
        title: "Marketing Automation",
        summary:
            "Email, SMS and CRM flows that follow up with every customer for you, so a first order has a better chance of a second.",
        icon: IconRocket,
        capabilities: [
            "Lifecycle Email",
            "SMS Flows",
            "CRM Setup & Management",
            "Workflow Automation",
            "Audience Segmentation",
            "Revenue Attribution Reporting",
        ],
    },
    {
        slug: "lead-gen",
        title: "Lead Generation",
        summary:
            "We find the right people, reach out and sort the serious ones from the rest, so your calendar fills with meetings worth taking.",
        icon: IconChartBar,
        capabilities: [
            "Outbound Prospecting",
            "Inbound Capture",
            "Partnership Pipelines",
            "Sales Enablement",
            "Lead Scoring",
            "Pipeline Reporting",
        ],
    },
    {
        slug: "cro",
        title: "Conversion Optimization",
        summary:
            "We find where visitors drop off, test a fix, and keep the version that sells more.",
        icon: IconPaint,
        capabilities: [
            "A/B Testing",
            "Behavioral Research",
            "Funnel Analysis",
            "Heatmaps & Session Recordings",
            "Funnel Redesign",
            "Experiment Roadmaps",
        ],
    },
];

export type CaseStudy = {
    slug: string;
    client: string;
    industry: string;
    year: string;
    title: string;
    summary: string;
    challenge: string;
    strategy: string;
    result: string;
    metrics: { label: string; value: string }[];
    image?: string;
};

export const caseStudies: CaseStudy[] = [
    {
        slug: "an-nisas-world",
        client: "An Nisa's World",
        industry: "Women's Fashion & Embroidery",
        year: "2024",
        title: "Turning an offline reputation into an active online storefront.",
        image: "https://res.cloudinary.com/dqfvrpai8/image/upload/v1783246623/WhatsApp_Image_2026-07-05_at_4.15.55_PM_3_asyhuk.jpg",
        summary:
            "We built An Nisa's World's social media presence from the ground up, turning decades of offline trust into a consistent, order-generating online channel.",
        challenge:
            "An Nisa's World had a loyal customer base built over years of word-of-mouth, but almost no organized digital presence: inconsistent posting, no content calendar, and no clear brand voice across platforms.",
        strategy:
            "We built a structured bilingual content calendar mixing product storytelling, behind-the-scenes embroidery process content, and direct-response posts designed to move followers into DMs rather than passive scrolling. Every post followed a consistent visual and tonal identity.",
        result: "Within a few months of consistent, structured posting, the page saw steady growth in engagement and a real increase in DM inquiries converting into orders, giving the brand a repeatable content system it could run on its own going forward.",
        metrics: [
            { label: "Page Engagement", value: "+140%" },
            { label: "Monthly DM Inquiries", value: "3.2×" },
            { label: "Follower Growth", value: "+65%" },
        ],
    },
    {
        slug: "ultimate-tooth-station",
        client: "The Ultimate Tooth Station",
        industry: "Dental & Prosthodontic Care",
        year: "2025",
        title: "From zero online presence to a steady stream of booked patients.",
        image: "https://res.cloudinary.com/dqfvrpai8/image/upload/v1783246623/WhatsApp_Image_2026-07-05_at_4.15.55_PM_eik0jn.jpg",
        summary:
            "We built Dr. S. M. Forhad Arefin's entire digital presence from scratch: bios, content, ads, and reporting, turning clinical credibility into consistent appointment bookings.",
        challenge:
            "Dr. Arefin had strong clinical reputation as a prosthodontist but no digital footprint at all: no bios, no content system, no ad strategy, and no way for prospective patients to discover or book him online.",
        strategy:
            'We built the complete setup from the ground up: professional bios, a bilingual (Bengali + English) content calendar mixing educational, storytelling, and CTA-driven posts, and a simple comment-keyword system ("BOOK", "APPOINTMENT", "CHECKUP") that turned curious readers into direct leads. This was backed by targeted Meta ad campaigns and a monthly performance report to keep refining what worked.',
        result: "A consistent content and ad system now runs every month, generating a steady flow of appointment inquiries straight from Facebook, with full performance visibility so strategy improves every cycle instead of running blind.",
        metrics: [
            { label: "Monthly Appointment Inquiries", value: "45+" },
            { label: "Post Engagement Rate", value: "6.8%" },
            { label: "Meta Ad CTR", value: "3.1%" },
        ],
    },
    {
        slug: "sara-interior-opc",
        client: "Sara Interior OPC",
        industry: "Graphic Design Consultancy",
        year: "2024",
        title: "A brand audit and pitch system for a growing design consultancy.",
        image: "https://res.cloudinary.com/dqfvrpai8/image/upload/v1783246624/WhatsApp_Image_2026-07-05_at_4.15.55_PM_2_cyrixw.jpg",
        summary:
            "We ran a full brand audit and repositioning process for Sara Interior OPC, translating strong design work into a proposal system that could win bigger commercial clients.",
        challenge:
            "Sara Interior OPC had genuinely strong design capability, but no clear brand positioning and no repeatable way to pitch; every proposal was built from scratch, which slowed down client acquisition.",
        strategy:
            "We conducted a complete brand audit, refined the consultancy's core positioning and messaging, and built a reusable pitch and proposal framework, refined across multiple rounds directly with the founder, Naser Hossain, until it was tight enough to send with confidence.",
        result: "The consultancy came out with a clear brand story, a defined set of positioning pillars, and a proposal framework it can now reuse for every new pitch instead of starting from zero each time.",
        metrics: [
            { label: "Brand Audit", value: "Completed" },
            { label: "Proposal Iterations", value: "4 Rounds" },
            { label: "Positioning Pillars Defined", value: "3" },
        ],
    },
];

export const stats: { value: string; label: string }[] = [
    { value: "$5M", label: "Revenue moved for clients" },
    { value: "4.6×", label: "Average return on ad spend" },
    { value: "98%", label: "Clients who stay with us" },
    { value: "30+", label: "Brands launched" },
];

export const clientsSummary =
    "12 brands in 4 categories are growing with us right now, and we work with businesses in 14 countries.";

export const clients = [
    "TSC",
    "The Ultimate Tooth Station",
    "Cut Out Pixel",
    "Family Rialto",
    "An Nisa's World",
    "Cholo Academy",
    "Bindu IT",
    "Bindu Mart",
    "Fuyad Hasan Fahim",
];

export const promises: {
    title: string;
    text: string;
    link?: { href: string; label: string };
}[] = [
    {
        title: "The same person, start to finish",
        text: "Whoever audits your business also runs your ads and reports the results.",
    },
    {
        title: "One scorecard, agreed in week one",
        text: "We set the goals together before work starts, then measure revenue, pipeline and brand against them.",
    },
    {
        title: "No lock-in",
        text: "Most clients start with three months and then continue by the quarter. 98% choose to stay.",
    },
    {
        title: "Prices you can see",
        text: "Monthly plans start at ৳12,000 and every package is listed in full.",
        link: { href: "/pricing", label: "See pricing" },
    },
    {
        title: "An honest answer about fit",
        text: "If we are not the right team for you, we say so on the first call.",
    },
];

export type Testimonial = {
    quote: string;
    name: string;
    role: string;
};

export const testimonials: Testimonial[] = [
    {
        quote: "Draft To Brand didn't just rebrand us. They reframed what our company stands for. The lift in conversion was immediate.",
        name: "Sabid Khan",
        role: "Client",
    },
    {
        quote: "We finally have a website that matches the quality of our work. Inbound has quadrupled and the calibre of leads is a different league.",
        name: "Masum Kamal",
        role: "Client",
    },
    {
        quote: "The most strategic team we've worked with. They think like a CMO, design like a studio, and execute like a performance team.",
        name: "Fuyad Hasan Fahim",
        role: "Client",
    },
    {
        quote: "From positioning to lifecycle email, the work compounded month after month. Our LTV nearly tripled.",
        name: "Md. Safiq",
        role: "Client",
    },
    {
        quote: "Editorial taste, operator-grade execution. They felt like an extension of our team from week one.",
        name: "Dr. S.M. Arefin",
        role: "Client",
    },
    {
        quote: "They take brand seriously in a way most agencies don't. Every deliverable felt considered, calm, and intentional.",
        name: "Md. Jubayer Hossain",
        role: "Client",
    },
];

export type Pricing = {
    name: string;
    price: string;
    cadence: string;
    description: string;
    features: string[];
    recommended?: boolean;
    cta: string;
};

export const pricing: Pricing[] = [
    {
        name: "Starter",
        price: "৳12,000",
        cadence: "per month",
        description:
            "For businesses getting started. One channel, managed properly.",
        features: [
            "Facebook Page management (1 platform)",
            "10 posts/creatives per month",
            "Basic Meta Ads setup & monitoring (client's budget, our management)",
            "1 performance report per month",
            "Direct support via WhatsApp",
        ],
        cta: "Start with Starter",
    },
    {
        name: "Growth",
        price: "৳19,000",
        cadence: "per month",
        description:
            "For brands ready to scale. Full Meta Ads management across two channels with a dedicated account manager.",
        features: [
            "2 channels (Facebook + Instagram / Website)",
            "20 creatives per month (posts + ad creatives)",
            "Full Meta Ads management + Pixel/CAPI setup",
            "1 strategy call per month",
            "Dedicated account manager",
            "Quarterly creative refresh",
        ],
        recommended: true,
        cta: "Choose Growth",
    },
    {
        name: "Premium",
        price: "৳29,000",
        cadence: "per month",
        description:
            "For brands going all-in. Full-channel coverage, brand strategy, and a direct line to the founder.",
        features: [
            "3+ channels, full coverage",
            "35+ creatives per month",
            "Brand strategy + design system",
            "Advanced analytics + custom reporting",
            "Direct line with the founder",
            "Monthly growth review meeting",
        ],
        cta: "Talk to Founders",
    },
];

export const compareRows: {
    label: string;
    values: [string, string, string];
}[] = [
    { label: "Channels", values: ["1", "2", "3+"] },
    { label: "Creatives / month", values: ["10", "20", "35+"] },
    {
        label: "Meta Ads Management",
        values: [
            "Basic setup & monitoring",
            "Full management + Pixel/CAPI",
            "Full management + Pixel/CAPI",
        ],
    },
    { label: "Strategy Calls", values: ["-", "Monthly", "Monthly review"] },
    { label: "Dedicated Account Manager", values: ["-", "✓", "✓"] },
    {
        label: "Performance Reporting",
        values: ["Monthly", "Monthly", "Advanced + Custom"],
    },
    { label: "Brand Strategy + Design System", values: ["-", "-", "✓"] },
    { label: "Founder's Line", values: ["-", "-", "Direct"] },
];

export const faqs: { q: string; a: string }[] = [
    {
        q: "How long is a typical engagement?",
        a: "Most clients start on a three-month foundation and roll into a quarterly retainer. There is no lock-in.",
    },
    {
        q: "Do you work with early-stage companies?",
        a: "Yes, when it is a good fit. We work best with founders who take brand and marketing seriously from the start.",
    },
    {
        q: "Can we engage you for a single project?",
        a: "We take on a limited number of project engagements per quarter, usually rebrands, launches or website builds. Reach out and we'll tell you honestly if there's a fit.",
    },
    {
        q: "Which industries do you specialize in?",
        a: "We do our best work with DTC, healthtech, B2B SaaS, hospitality and design-led professional services.",
    },
    {
        q: "How do you measure success?",
        a: "Revenue, pipeline and brand equity, measured against the goals we agree on in week one. Every retainer has a scorecard.",
    },
];

export const processSteps: {
    number: string;
    title: string;
    description: string;
}[] = [
    {
        number: "01",
        title: "Discovery",
        description:
            "We start with your business: goals, budget, customers and the market you sell in.",
    },
    {
        number: "02",
        title: "Strategy",
        description:
            "We turn that into a plan. Who you are for, what you say and where the money goes.",
    },
    {
        number: "03",
        title: "Design & Build",
        description:
            "We make what the plan calls for: the brand, the pages, the posts and the ads.",
    },
    {
        number: "04",
        title: "Launch",
        description:
            "Your page, your site and your ads go live together, all saying the same thing.",
    },
    {
        number: "05",
        title: "Compound",
        description:
            "We test something new every week and reset the plan every quarter, with the same team.",
    },
];

export const timeline: { year: string; title: string; description: string }[] =
    [
        {
            year: "2024",
            title: "One founder, one laptop",
            description:
                "Draft to Brand started as an independent practice in Gaibandha. One founder handled the strategy, the content and the client work, because small businesses deserve agency-grade marketing too.",
        },
        {
            year: "2025",
            title: "The first anchor clients",
            description:
                "Clients in healthcare and IT came on board. We built their social media, Meta Ads and monthly reports from the ground up, with content in Bengali and English.",
        },
        {
            year: "2026",
            title: "A growing studio",
            description:
                "We run live accounts for dental, IT and e-commerce clients, with strategy, content and paid media handled by one team.",
        },
    ];

export const values: { title: string; description: string }[] = [
    {
        title: "Strategy before design",
        description:
            "Nothing gets designed until we know who it is for and what it should change.",
    },
    {
        title: "One team, start to finish",
        description:
            "The person who audits your business also runs your ads and reports the results.",
    },
    {
        title: "Work we would sign",
        description:
            "Careful design is how a small business starts to look like one people can trust.",
    },
    {
        title: "We think like owners",
        description:
            "We look at pipelines, margins and revenue before we look at likes.",
    },
];
