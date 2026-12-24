import { cn } from "@/lib/utils";

/** Page headline: each line rises out of its own mask, once, on load. */
export function Headline({
  lines,
  className,
}: {
  lines: string[];
  className?: string;
}) {
  return (
    <h1
      className={cn(
        "font-heading font-bold tracking-[-0.045em]",
        className,
        // Last, because a text size in className would drop it
        "leading-[0.98]",
      )}
    >
      {lines.map((line, i) => (
        <span
          key={line}
          className="-mb-[0.14em] block overflow-hidden pb-[0.14em]"
        >
          <span
            className="animate-rise block"
            style={{ animationDelay: `${i * 90}ms` }}
          >
            {line}{" "}
          </span>
        </span>
      ))}
    </h1>
  );
}
