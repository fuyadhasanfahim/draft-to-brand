'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Fragment, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { IconMenu2 } from '@tabler/icons-react';
import { navLinks, resourceLinks, siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';
import { MobileMenu } from './mobile-menu';
import { ResourcesMenu } from './resources-menu';

const itemClass =
    'relative rounded-full px-4 py-2.5 text-[15px] font-medium text-foreground/70 transition-colors hover:text-foreground';

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const isActive = (href: string) =>
        pathname === href || pathname.startsWith(`${href}/`);

    return (
        <>
            <motion.header
                initial={{ y: -24 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:px-6 md:pt-5"
            >
                {/* Full width at the top of the page, drawn in tighter once you scroll */}
                <div
                    className={cn(
                        'relative flex w-full items-center justify-between rounded-full border border-[color:var(--color-border)] bg-white py-2 pr-2 pl-5 transition-[max-width,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:pl-6',
                        scrolled
                            ? 'max-w-[1040px] shadow-[0_16px_50px_-18px_rgba(24,25,25,0.45)]'
                            : 'max-w-[1240px]',
                    )}
                >
                    <Link
                        href="/"
                        className="flex shrink-0 items-center"
                        aria-label={siteConfig.name}
                    >
                        <Image
                            src="/logo.png"
                            width={1040}
                            height={338}
                            alt={siteConfig.name}
                            className="h-8 w-auto object-contain md:h-10"
                            priority
                        />
                    </Link>

                    <nav aria-label="Main" className="hidden items-center lg:flex">
                        {navLinks.map((link) => (
                            <Fragment key={link.href}>
                                {link.href === '/about' && (
                                    <ResourcesMenu
                                        className={cn(
                                            itemClass,
                                            resourceLinks.some((l) => isActive(l.href)) &&
                                                'text-foreground',
                                        )}
                                    >
                                        {resourceLinks.some((l) => isActive(l.href)) && (
                                            <ActiveStroke />
                                        )}
                                    </ResourcesMenu>
                                )}
                                <Link
                                    href={link.href}
                                    aria-current={isActive(link.href) ? 'page' : undefined}
                                    className={cn(
                                        itemClass,
                                        isActive(link.href) && 'text-foreground',
                                    )}
                                >
                                    {isActive(link.href) && <ActiveStroke />}
                                    {link.label}
                                </Link>
                            </Fragment>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2">
                        <Link
                            href="/contact"
                            className="btn-accent h-11 px-6 py-0 text-[15px] max-[359px]:hidden!"
                        >
                            Book a Call
                        </Link>
                        <button
                            type="button"
                            onClick={() => setOpen(true)}
                            aria-label="Open menu"
                            className="grid h-11 w-11 place-items-center rounded-full bg-[#282a2a] text-white lg:hidden"
                        >
                            <IconMenu2 size={20} />
                        </button>
                    </div>
                </div>
            </motion.header>

            <MobileMenu open={open} onClose={() => setOpen(false)} />
        </>
    );
}

/** The logo's marker stroke, under the page you are on. */
function ActiveStroke() {
    return (
        <motion.svg
            layoutId="nav-stroke"
            aria-hidden
            viewBox="0 0 60 8"
            preserveAspectRatio="none"
            fill="none"
            className="absolute inset-x-4 bottom-1 h-1.5 w-[calc(100%-2rem)] overflow-visible drop-shadow-[0_0_6px_rgba(255,49,49,0.7)]"
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
            <path
                d="M2 5 C 16 1.5 40 2 58 3.5"
                stroke="#ff3131"
                strokeWidth={3}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
            />
        </motion.svg>
    );
}
