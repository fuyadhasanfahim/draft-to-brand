import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";

export function SectionHeading({
  title,
  intro,
  link,
}: {
  title: string;
  intro?: string;
  link?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <h2 className="max-w-4xl font-heading text-4xl leading-[1.02] font-bold tracking-[-0.035em] text-balance md:text-6xl">
          {title}
        </h2>
        {intro && (
          <p className="mt-5 max-w-xl text-lg leading-7 text-pretty text-muted">{intro}</p>
        )}
      </div>
      {link && (
        <Link href={link.href} className="btn-secondary group shrink-0 self-start md:self-auto">
          {link.label}
          <IconArrowUpRight
            size={18}
            stroke={1.75}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      )}
    </div>
  );
}
