import { IconCheck, IconMinus } from "@tabler/icons-react";
import { compareRows, pricing } from "@/lib/data";
import { cn } from "@/lib/utils";

function Value({ children }: { children: string }) {
  if (children === "✓")
    return (
      <>
        <IconCheck aria-hidden size={22} stroke={2.5} className="text-primary" />
        <span className="sr-only">Included</span>
      </>
    );
  if (children === "-")
    return (
      <>
        <IconMinus aria-hidden size={20} className="opacity-40" />
        <span className="sr-only">Not included</span>
      </>
    );
  return children;
}

export function CompareTable() {
  return (
    <div className="relative -mx-6 overflow-x-auto px-6 md:mx-0 md:px-0">
      <table className="w-full min-w-[680px] border-separate border-spacing-0 text-left text-base">
        <thead>
          <tr>
            <td className="w-[28%]" />
            {pricing.map((p) => (
              <th
                key={p.name}
                scope="col"
                className={cn(
                  "px-5 pt-6 pb-5 font-heading text-2xl font-bold tracking-[-0.025em]",
                  p.recommended && "rounded-t-[24px] bg-dark text-white",
                )}
              >
                {p.name}
                <span
                  className={cn(
                    "mt-1 block font-sans text-base font-normal tracking-normal",
                    p.recommended ? "text-white/70" : "text-muted",
                  )}
                >
                  {p.price}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {compareRows.map((row, r) => (
            <tr key={row.label}>
              <th
                scope="row"
                className="border-t border-foreground/12 py-4 pr-5 font-semibold"
              >
                {row.label}
              </th>
              {row.values.map((v, i) => (
                <td
                  key={pricing[i].name}
                  className={cn(
                    "border-t px-5 py-4",
                    pricing[i].recommended
                      ? "border-white/12 bg-dark text-white"
                      : "border-foreground/12 text-muted",
                    pricing[i].recommended &&
                      r === compareRows.length - 1 &&
                      "rounded-b-[24px]",
                  )}
                >
                  <Value>{v}</Value>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
