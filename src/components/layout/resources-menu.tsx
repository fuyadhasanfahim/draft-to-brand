'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IconArrowUpRight, IconChevronDown } from '@tabler/icons-react';
import { tools } from '@/lib/tools';
import { cn } from '@/lib/utils';
import { GlowLine } from '../shared/glow-line';

/** Opens on hover, click or keyboard; Escape or leaving it closes it. */
export function ResourcesMenu({
    className,
    children,
}: {
    className: string;
    /** The active marker, drawn behind the label */
    children?: React.ReactNode;
}) {
    const [open, setOpen] = useState(false);
    const button = useRef<HTMLButtonElement>(null);
    const close = () => setOpen(false);

    return (
        <div
            onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
            onPointerLeave={(e) => e.pointerType === 'mouse' && close()}
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && close()}
            onKeyDown={(e) => {
                if (e.key !== 'Escape' || !open) return;
                close();
                button.current?.focus();
            }}
        >
            <button
                ref={button}
                type="button"
                aria-expanded={open}
                aria-controls="resources-menu"
                // Hover has already opened it for a mouse, so a click must not close it
                onClick={(e) => {
                    const { pointerType } = e.nativeEvent as PointerEvent;
                    setOpen(pointerType === 'mouse' || !open);
                }}
                className={cn(className, 'flex items-center gap-1', open && 'text-foreground')}
            >
                {children}
                Resources
                <IconChevronDown
                    size={15}
                    stroke={2}
                    className={cn(
                        'transition-transform duration-300',
                        open && 'rotate-180',
                    )}
                />
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        id="resources-menu"
                        initial={{ opacity: 0, y: -8, clipPath: 'inset(0% 0% 60% 0% round 28px)' }}
                        animate={{ opacity: 1, y: 0, clipPath: 'inset(-20% -20% -40% -20% round 28px)' }}
                        exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute top-full left-1/2 w-[760px] -translate-x-1/2 pt-3"
                    >
                        <div className="grid grid-cols-[17rem_1fr] gap-2 rounded-[28px] border border-[color:var(--color-border)] bg-white p-2 shadow-[0_30px_80px_-24px_rgba(24,25,25,0.45)]">
                            <Link
                                href="/case-studies"
                                onClick={close}
                                className="group relative isolate flex min-h-60 flex-col justify-end overflow-hidden rounded-[22px] bg-ink bg-[radial-gradient(16rem_12rem_at_100%_0%,rgba(255,49,49,0.4),transparent_70%)] p-5 text-white"
                            >
                                <GlowLine
                                    viewBox="0 0 560 420"
                                    path="M20 330 C 90 210 200 150 270 200 C 335 250 290 380 210 372 C 130 362 150 240 240 185 C 330 130 430 120 530 40"
                                    head="M438 40 L530 40 L498 126"
                                    width={20}
                                    className="absolute top-5 right-5 -z-10 w-36"
                                />
                                <span className="font-heading text-2xl font-bold tracking-[-0.025em]">
                                    Case Studies
                                </span>
                                <span className="mt-1 text-sm leading-5 text-white/75">
                                    What was wrong, what we did and what changed.
                                </span>
                            </Link>

                            <div className="flex flex-col">
                                {tools.map((tool) => (
                                    <Link
                                        key={tool.slug}
                                        href={`/tools/${tool.slug}`}
                                        onClick={close}
                                        className="group flex flex-1 items-start gap-4 rounded-[22px] p-4 transition-colors hover:bg-paper"
                                    >
                                        <tool.icon
                                            size={26}
                                            stroke={1.5}
                                            className="mt-0.5 shrink-0 text-primary"
                                        />
                                        <span>
                                            <span className="font-heading text-lg font-bold tracking-[-0.02em]">
                                                {tool.title}
                                            </span>
                                            <span className="mt-0.5 block text-sm leading-5 text-muted">
                                                {tool.short}
                                            </span>
                                        </span>
                                    </Link>
                                ))}
                                <Link
                                    href="/tools"
                                    onClick={close}
                                    className="group mx-4 flex items-center justify-between border-t border-foreground/12 py-4 text-sm font-semibold"
                                >
                                    All free tools
                                    <IconArrowUpRight
                                        size={18}
                                        stroke={1.75}
                                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    />
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
