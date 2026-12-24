import Link from 'next/link';
import { siteConfig, navLinks, resourceLinks } from '@/lib/site';
import {
    IconBrandInstagram,
    IconBrandLinkedin,
    IconBrandX,
} from '@tabler/icons-react';
import { services } from '@/lib/data';
import { FooterWordmark } from './footer-wordmark';

const footerServices = services.slice(0, 6);

export function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="relative mt-24 overflow-hidden bg-[#282a2a] text-white md:mt-32">
            <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
                <div className="grid grid-cols-1 gap-12 pt-20 pb-14 md:pt-24 md:pb-16 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-5">
                        <p className="max-w-md font-heading text-3xl leading-[1.08] font-bold tracking-[-0.03em] md:text-[2.75rem]">
                            We turn ideas into brands that people remember.
                        </p>
                        <div className="mt-10 flex gap-3">
                            <SocialLink
                                href={siteConfig.socials.instagram}
                                label="Instagram"
                            >
                                <IconBrandInstagram size={18} />
                            </SocialLink>
                            <SocialLink
                                href={siteConfig.socials.linkedin}
                                label="LinkedIn"
                            >
                                <IconBrandLinkedin size={18} />
                            </SocialLink>
                            <SocialLink href={siteConfig.socials.x} label="X">
                                <IconBrandX size={18} />
                            </SocialLink>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-10 md:grid-cols-[1fr_1fr_auto] lg:col-span-7 lg:grid-cols-[auto_1fr_auto] xl:grid-cols-[1fr_1fr_auto]">
                        <FooterCol title="Studio">
                            {[...navLinks, ...resourceLinks].map((l) => (
                                <FooterLink key={l.href} href={l.href}>
                                    {l.label}
                                </FooterLink>
                            ))}
                        </FooterCol>
                        <FooterCol title="Services">
                            {footerServices.map((s) => (
                                <FooterLink
                                    key={s.slug}
                                    href={`/services#${s.slug}`}
                                >
                                    {s.title}
                                </FooterLink>
                            ))}
                        </FooterCol>
                        <FooterCol title="Contact">
                            <FooterLink href={`mailto:${siteConfig.email}`}>
                                {siteConfig.email}
                            </FooterLink>
                            <FooterLink href={siteConfig.whatsappUrl} external>
                                WhatsApp
                            </FooterLink>
                            <FooterLink href={siteConfig.calendly} external>
                                Book a Call
                            </FooterLink>
                        </FooterCol>
                    </div>
                </div>

                <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 py-8 text-sm text-white/65 md:flex-row">
                    <span className="flex flex-col items-center gap-1 text-center md:flex-row md:gap-2 md:text-left">
                        <span>
                            © {year} {siteConfig.name}. All rights reserved.
                        </span>
                        <span className="hidden text-white/20 md:inline">
                            /
                        </span>
                        <span>
                            Made by{" "}
                            <a
                                href="https://midlineseven.com/?utm_source=drafttobrand"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-white/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/50"
                            >
                                Midline Seven
                            </a>
                        </span>
                    </span>
                </div>

                <FooterWordmark />
            </div>
        </footer>
    );
}

function FooterCol({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    return (
        <div className="flex flex-col gap-4">
            <p className="text-sm font-medium text-white/60">
                {title}
            </p>
            <ul className="flex flex-col gap-3 text-[15px] text-white/80">
                {children}
            </ul>
        </div>
    );
}

function FooterLink({
    href,
    children,
    external,
}: {
    href: string;
    children: React.ReactNode;
    external?: boolean;
}) {
    if (external) {
        return (
            <li>
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                >
                    {children}
                </a>
            </li>
        );
    }
    return (
        <li>
            <Link href={href} className="transition-colors hover:text-white">
                {children}
            </Link>
        </li>
    );
}

function SocialLink({
    href,
    label,
    children,
}: {
    href: string;
    label: string;
    children: React.ReactNode;
}) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/80 transition-colors hover:bg-white hover:text-[#282a2a]"
        >
            {children}
        </a>
    );
}
