import Image from "next/image";
import { team } from "@/lib/data";
import { cn } from "@/lib/utils";

const stages = [
  "bg-[linear-gradient(to_bottom_right,#f02d2d,#a01818)] lg:h-[36rem]",
  "bg-white/10 lg:h-[23rem]",
  "bg-white/10 lg:h-[23rem]",
];
// Portraits are framed differently, so each is sized until the faces match
const sizes = [
  "h-[36rem] lg:h-[43rem]",
  "h-[30.5rem] lg:h-[29.5rem]",
  "h-[30.5rem] lg:h-[29.5rem]",
];

/** Everyone stands on their own panel, a head taller than it. */
export function TeamLineup() {
  return (
    <ul className="grid gap-x-5 gap-y-32 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr] lg:items-end">
      {team.map((m, i) => (
        <li key={m.role} className={cn(i === 0 && "sm:col-span-2 lg:col-span-1")}>
          <div className={cn("relative h-[24rem] rounded-[28px] lg:rounded-[40px]", stages[i])}>
            <div className="absolute inset-x-0 -top-24 bottom-0 flex items-end justify-center overflow-hidden rounded-b-[28px] lg:rounded-b-[40px]">
              <Image
                {...m.photo}
                alt={m.name ? `${m.name}, ${m.role}` : `Our ${m.role}`}
                sizes="(min-width: 1024px) 480px, 90vw"
                loading="eager"
                className={cn(
                  "w-auto max-w-none shrink-0 self-start drop-shadow-[0_16px_40px_rgba(0,0,0,0.4)]",
                  sizes[i],
                )}
              />
            </div>
          </div>
          <div className="lg:min-h-40">
          <h2
            className={cn(
              "mt-6 font-heading text-2xl leading-tight font-bold tracking-[-0.03em] text-balance",
              i === 0 && "md:text-4xl",
            )}
          >
            {m.name && <span className="block">{m.name}</span>}
            {m.role}
          </h2>
          <p className="mt-2 max-w-sm text-lg leading-7 text-white/75">{m.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
