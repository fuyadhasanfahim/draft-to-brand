import type { Metadata } from 'next';
import {
    Caveat_Brush,
    Hind_Siliguri,
    Inter,
    Red_Hat_Display,
} from 'next/font/google';
import './globals.css';
import { services } from '@/lib/data';
import { siteConfig } from '@/lib/site';

const display = Inter({
    variable: '--font-display',
    subsets: ['latin'],
    display: 'swap',
});

// Matches the geometric "Brand" in the logo
const heading = Red_Hat_Display({
    variable: '--font-heading',
    subsets: ['latin'],
    display: 'swap',
});

// Matches the handwritten "Draft" in the logo
const hand = Caveat_Brush({
    variable: '--font-hand',
    subsets: ['latin'],
    weight: '400',
    display: 'swap',
});

const bengali = Hind_Siliguri({
    variable: '--font-bengali',
    subsets: ['bengali', 'latin'],
    weight: ['400', '500', '600', '700'],
    display: 'swap',
});

export const metadata: Metadata = {
    title: {
        default: `${siteConfig.name} | ${siteConfig.tagline}`,
        template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    metadataBase: new URL(siteConfig.url),
    alternates: { canonical: '/', types: { 'text/markdown': '/llms.txt' } },
    openGraph: {
        title: `${siteConfig.name} | ${siteConfig.tagline}`,
        description: siteConfig.description,
        url: siteConfig.url,
        siteName: siteConfig.name,
        type: 'website',
        images: [
            {
                url: siteConfig.ogImage,
                width: 1200,
                height: 630,
                alt: siteConfig.name,
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: `${siteConfig.name} | ${siteConfig.tagline}`,
        description: siteConfig.description,
        images: [siteConfig.ogImage],
    },
};

const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    logo: siteConfig.ogImage,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.whatsapp,
    address: {
        '@type': 'PostalAddress',
        addressLocality: 'Gaibandha',
        addressCountry: 'BD',
    },
    knowsAbout: services.map((s) => s.title),
    sameAs: [
        siteConfig.socials.instagram,
        siteConfig.socials.linkedin,
        siteConfig.socials.x,
    ],
};

export const viewport = {
    themeColor: '#ffffff',
    width: 'device-width',
    initialScale: 1,
};

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html
            lang="en"
            className={`${display.variable} ${heading.variable} ${hand.variable} ${bengali.variable} h-full antialiased`}
            data-scroll-behavior="smooth"
        >
            <body className="min-h-full overflow-x-hidden bg-background text-foreground">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(organizationJsonLd).replace(
                            /</g,
                            '\\u003c',
                        ),
                    }}
                />
                {children}
            </body>
        </html>
    );
}
