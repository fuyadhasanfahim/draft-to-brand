"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { IconBrandWhatsapp, IconX } from "@tabler/icons-react";
import { navLinks, siteConfig } from "@/lib/site";
import { tools } from "@/lib/tools";
import { cn } from "@/lib/utils";

const resources = [
  { label: "Case Studies", href: "/case-studies" },
  ...tools.map((t) => ({ label: t.title, href: `/tools/${t.slug}` })),
];

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Main navigation"
          initial={{ clipPath: "circle(0% at calc(100% - 42px) 42px)" }}
          animate={{ clipPath: "circle(150% at calc(100% - 42px) 42px)" }}
          exit={{ clipPath: "circle(0% at calc(100% - 42px) 42px)" }}
          transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
          className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-ink bg-[radial-gradient(30rem_24rem_at_100%_0%,rgba(255,49,49,0.35),transparent_70%)] px-6 pt-5 pb-8 text-white lg:hidden"
        >
          <div className="flex justify-end">
            <button
              ref={closeButton}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="grid h-11 w-11 place-items-center rounded-full bg-white text-foreground"
            >
              <IconX size={20} />
            </button>
          </div>

          <nav aria-label="Main" className="mt-4">
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className={cn(
                      "block py-2 font-heading text-[2.6rem] leading-[1.05] font-bold tracking-[-0.04em]",
                      pathname.startsWith(link.href) && "text-primary",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-8 border-t border-dashed border-white/30 pt-6 text-base text-white/60">
              Resources
            </p>
            <ul className="mt-2">
              {resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={cn(
                      "block py-2.5 text-lg font-medium",
                      pathname.startsWith(link.href) && "text-primary",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto flex flex-col gap-3 pt-10">
            <Link href="/contact" onClick={onClose} className="btn-accent">
              Book a 30-minute call
            </Link>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light"
            >
              <IconBrandWhatsapp size={20} stroke={1.75} />
              Message on WhatsApp
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
