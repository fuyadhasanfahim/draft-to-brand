export type Service = {
    slug: string;
    title: string;
    summary: string;
    /** What the work is made of. */
    includes: string[];
};

export const servicesHeading = "Seven services. One growth direction.";
export const servicesIntro =
    "Social media management is what we do most. Six more services build on it, from ads and branding to SaaS.";

// The core service first. Pages number them 1 to 7, in this order
export const services: Service[] = [
    {
        slug: "social-media-management",
        title: "Social Media Management",
        summary:
            "A month of posts planned ahead and made for each platform, with someone answering your customers and checking what works.",
        includes: [
            "Social media strategy",
            "Content calendar & planning",
            "Social media management",
            "Community management",
            "Performance monitoring",
        ],
    },
    {
        slug: "digital-marketing-paid-advertising",
        title: "Digital Marketing & Paid Advertising",
        summary:
            "Meta and Google ads aimed at the people most likely to buy, with the budget moved to what works.",
        includes: [
            "Meta Ads management",
            "Google Ads management",
            "Campaign strategy",
            "Audience targeting",
            "Retargeting & campaign optimization",
        ],
    },
    {
        slug: "brand-strategy-identity",
        title: "Brand Strategy & Identity",
        summary:
            "What your brand stands for, and a look that says it the same way everywhere.",
        includes: [
            "Brand positioning",
            "Brand strategy",
            "Brand identity development",
            "Logo & visual identity",
            "Brand guidelines",
        ],
    },
    {
        slug: "content-strategy-marketing",
        title: "Content Strategy & Marketing",
        summary:
            "The stories your customers care about, planned and turned into content for every channel.",
        includes: [
            "Content strategy",
            "Content planning",
            "Social media content",
            "Brand storytelling",
            "Content marketing",
        ],
    },
    {
        slug: "marketing-strategy-consultancy",
        title: "Marketing Strategy & Consultancy",
        summary:
            "We study your market and your competitors, then give you a plan you can follow.",
        includes: [
            "Market research",
            "Competitor analysis",
            "Marketing roadmap",
            "Business growth strategy",
            "Marketing consultancy",
        ],
    },
    {
        slug: "lead-generation",
        title: "Lead Generation",
        summary:
            "Campaigns that bring in enquiries, and follow-up that turns them into customers.",
        includes: [
            "Lead generation strategy",
            "B2B lead generation",
            "Lead campaign management",
            "Lead funnel strategy",
            "Lead nurturing strategy",
        ],
    },
    {
        slug: "saas-product-marketing",
        title: "SaaS Product & Marketing Consultancy",
        summary:
            "For software founders: what to build, who it is for and how to bring it to market.",
        includes: [
            "SaaS product strategy",
            "Product positioning",
            "Go-to-market strategy",
            "SaaS marketing strategy",
        ],
    },
];

export const [coreService, ...otherServices] = services;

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

/** Finished stories with numbers. Each one gets its own page. */
export const caseStudies: CaseStudy[] = [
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

/** Industries we have worked in, in the order they are shown. */
export const industries = [
    "Food & Hospitality",
    "E-commerce & Retail",
    "Education & EdTech",
    "Healthcare",
    "Interior & Architecture",
    "Electronics & Technology",
] as const;
export type Industry = (typeof industries)[number];

export type Project = {
    slug: string;
    client: string;
    /** What the business is, in its own words. */
    kind: string;
    /** Where it belongs in the industry filter. */
    industries: Industry[];
    /** Left out until the client's details are written down. */
    focus?: string;
    summary?: string;
    services: string[];
    /** Slugs in `services` that this work used. */
    serviceSlugs: string[];
    featured?: boolean;
    /** Slug in `caseStudies`, when there is a photo, numbers and a full story. */
    study?: string;
};

// The client history. Dawat first, because it is our international client
export const projects: Project[] = [
    {
        slug: "dawat-restaurant",
        client: "Dawat Restaurant",
        kind: "International restaurant and hospitality",
        industries: ["Food & Hospitality"],
        focus: "International market, social media and paid advertising",
        summary:
            "A client in Italy with more than one business. We run the social media and marketing for them from Bangladesh.",
        services: [
            "Social media management",
            "Digital marketing strategy",
            "Meta paid advertising",
            "Social media content planning",
            "Multiple business account management",
        ],
        serviceSlugs: [
            "social-media-management",
            "digital-marketing-paid-advertising",
            "content-strategy-marketing",
        ],
        featured: true,
    },
    {
        slug: "ultimate-tooth-station",
        client: "The Ultimate Tooth Station",
        kind: "Dental clinic",
        industries: ["Healthcare"],
        focus: "Healthcare branding and patient acquisition",
        summary:
            "A dental clinic in Dhaka Cantonment. We worked on it from the first brand identity through to the digital marketing.",
        services: [
            "Brand identity development",
            "Logo design",
            "Brand strategy",
            "Digital marketing strategy",
            "Meta paid advertising",
        ],
        serviceSlugs: [
            "digital-marketing-paid-advertising",
            "brand-strategy-identity",
            "lead-generation",
        ],
        featured: true,
        study: "ultimate-tooth-station",
    },
    {
        slug: "shikhaloy",
        client: "Shikhaloy",
        kind: "EdTech and SaaS",
        industries: ["Education & EdTech"],
        focus: "SaaS product marketing and business development",
        summary:
            "Software that makes running a school or college simpler. Beside the marketing, we worked on building the product and setting the business strategy.",
        services: [
            "Digital marketing strategy",
            "Paid advertising",
            "SaaS product building consultancy",
            "Product marketing strategy",
            "Business and marketing consultancy",
            "Content strategy",
        ],
        serviceSlugs: [
            "digital-marketing-paid-advertising",
            "content-strategy-marketing",
            "marketing-strategy-consultancy",
            "saas-product-marketing",
        ],
        featured: true,
    },
    {
        slug: "daily-mart",
        client: "Daily Mart",
        kind: "E-commerce and F-commerce",
        industries: ["E-commerce & Retail"],
        focus: "E-commerce marketing and customer acquisition",
        summary:
            "A shop in Bangladesh that sells online and on Facebook. We ran its digital marketing and paid advertising.",
        services: [
            "Digital marketing strategy",
            "Meta Ads campaign management",
            "Paid advertising",
            "E-commerce customer acquisition",
        ],
        serviceSlugs: ["digital-marketing-paid-advertising"],
        featured: true,
    },
    {
        slug: "aangon-studio",
        client: "Aangon Studio",
        kind: "Interior design",
        industries: ["Interior & Architecture"],
        focus: "Visual identity, social media and digital marketing",
        summary:
            "An interior design firm. We brought order to how the brand looks and how it shows up online.",
        services: [
            "Social media management",
            "Digital marketing",
            "Meta paid advertising",
            "Social media content strategy",
            "Brand visual communication",
        ],
        serviceSlugs: [
            "social-media-management",
            "digital-marketing-paid-advertising",
            "brand-strategy-identity",
            "content-strategy-marketing",
        ],
        featured: true,
    },
    {
        slug: "an-nisas-world",
        client: "An Nisa's World",
        kind: "Fashion and lifestyle retail",
        industries: ["E-commerce & Retail"],
        focus: "Brand development and visual identity",
        summary:
            "A retail brand for women. We worked on it from the earliest brand decisions to the identity people see.",
        services: [
            "Brand strategy",
            "Brand identity development",
            "Logo design",
            "Visual identity",
            "Brand direction",
        ],
        serviceSlugs: ["brand-strategy-identity"],
        featured: true,
    },
    {
        slug: "english-care",
        client: "English Care",
        kind: "English language academy",
        industries: ["Education & EdTech"],
        focus: "Education marketing and student acquisition",
        summary:
            "An English language academy. The marketing had two jobs: bring in students and grow the academy's presence online.",
        services: [
            "Digital marketing strategy",
            "Meta paid advertising",
            "Content planning",
            "Marketing strategy",
        ],
        serviceSlugs: [
            "digital-marketing-paid-advertising",
            "content-strategy-marketing",
            "marketing-strategy-consultancy",
            "lead-generation",
        ],
        featured: true,
    },
    {
        slug: "family-realty",
        client: "Family Realty",
        kind: "Herbal and healthcare products, sold online",
        industries: ["E-commerce & Retail"],
        focus: "Business consultancy, content strategy and paid advertising",
        summary:
            "A business selling herbal medicine and health products. We advised on the marketing, planned the content and ran the ads.",
        services: [
            "Marketing consultancy",
            "Content strategy",
            "Digital marketing strategy",
            "Meta paid advertising",
        ],
        serviceSlugs: [
            "digital-marketing-paid-advertising",
            "content-strategy-marketing",
            "marketing-strategy-consultancy",
        ],
        featured: true,
    },
    {
        slug: "raihans-english-academy",
        client: "Raihan's English Academy",
        kind: "English language learning",
        industries: ["Education & EdTech"],
        focus: "Student acquisition and digital advertising",
        summary:
            "An English learning centre. We ran the paid campaigns that promote it and bring in students.",
        services: [
            "Meta paid advertising",
            "Campaign management",
            "Audience targeting",
            "Marketing strategy",
        ],
        serviceSlugs: [
            "digital-marketing-paid-advertising",
            "marketing-strategy-consultancy",
            "lead-generation",
        ],
        featured: true,
    },
    {
        slug: "bindu-it",
        client: "Bindu IT",
        kind: "IT training and computer accessories",
        industries: ["Education & EdTech", "Electronics & Technology"],
        focus: "Digital marketing and business promotion",
        summary:
            "An IT training centre that also sells computer hardware and accessories. We ran its digital marketing.",
        services: [
            "Digital marketing",
            "Meta paid advertising",
            "Campaign management",
            "Business promotion",
        ],
        serviceSlugs: ["digital-marketing-paid-advertising"],
    },
    {
        slug: "bindutel",
        client: "BinduTel",
        kind: "Mobile and electronics e-commerce",
        industries: ["E-commerce & Retail", "Electronics & Technology"],
        focus: "E-commerce advertising",
        summary:
            "Mobile phones and related products, sold on Facebook and online. We ran the paid marketing.",
        services: [
            "Digital marketing",
            "Meta paid advertising",
            "Campaign management",
            "Audience targeting",
        ],
        serviceSlugs: ["digital-marketing-paid-advertising"],
    },
    {
        slug: "tsc",
        client: "TSC",
        kind: "Electronics",
        industries: ["Electronics & Technology"],
        focus: "Brand strategy and content planning",
        summary:
            "An electronics company. We worked out its brand positioning and planned its content.",
        services: ["Brand strategy", "Content strategy", "Marketing consultancy"],
        serviceSlugs: [
            "brand-strategy-identity",
            "content-strategy-marketing",
            "marketing-strategy-consultancy",
        ],
    },
    {
        slug: "cholo-academy",
        client: "Cholo Academy",
        kind: "EdTech",
        industries: ["Education & EdTech"],
        focus: "Learning that starts with “let’s go”",
        summary:
            "Cholo means “let’s go” in Bangla, and it is a fitting name for an EdTech company. Learning starts the day someone says it, and Cholo Academy puts that invitation right in its name.",
        // The work we did for them is not written down yet
        services: [],
        serviceSlugs: [],
        featured: true,
    },
];

export const dawat = projects[0];

/** Clients whose work used a service, for showing proof beside it. */
export const clientsFor = (service: string) =>
    projects.filter((p) => p.serviceSlugs.includes(service)).map((p) => p.client);

export const stats: { value: string; label: string }[] = [
    { value: "$23K", label: "Revenue moved for clients" },
    { value: "4.6×", label: "Average return on ad spend" },
    { value: "98%", label: "Clients who stay with us" },
    { value: "38+", label: "Businesses launched" },
];

export const clients = projects.map((p) => p.client);
export const clientsSummary = `${projects.length} businesses in ${industries.length} industries so far, and we work with businesses globally.`;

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
        a: "We take on a limited number of project engagements per quarter, usually rebrands or launches. Reach out and we'll tell you honestly if there's a fit.",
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
        title: "Create",
        description:
            "We make what the plan calls for: the brand, the content, the posts and the ads.",
    },
    {
        number: "04",
        title: "Launch",
        description:
            "Your page, your posts and your ads go live together, all saying the same thing.",
    },
    {
        number: "05",
        title: "Compound",
        description:
            "We test something new every week and reset the plan every quarter, with the same team.",
    },
];

export type TeamMember = {
    role: string;
    /** Printed above the role once we have it. */
    name?: string;
    photo: { src: string; width: number; height: number };
    text: string;
};

export const ceo: TeamMember = {
    role: "CEO & Founder",
    photo: { src: "/team/ceo-founder.webp", width: 1100, height: 1788 },
    text: "Started the studio in Gaibandha in 2024 with one laptop, and leads it today.",
};

export const team: TeamMember[] = [
    ceo,
    {
        role: "Content Strategist",
        photo: { src: "/team/content-strategist.webp", width: 925, height: 1051 },
        text: "Decides what you post, who it is for and when it goes out.",
    },
    {
        role: "Tracking & Analytics Specialist",
        photo: { src: "/team/tracking-analytics-specialist.webp", width: 1346, height: 1300 },
        text: "Sets up the tracking, so every result we report can be traced to its source.",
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
            title: "Going international",
            description:
                "At the start of 2026 we began serving international clients, and good reviews from abroad started coming in. One team still handles strategy, content and paid media.",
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
