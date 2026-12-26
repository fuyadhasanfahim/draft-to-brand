import {
  IconArmchair,
  IconBook2,
  IconCertificate,
  IconDental,
  IconDeviceDesktop,
  IconDeviceMobile,
  IconHanger,
  IconMessageLanguage,
  IconPlant2,
  IconPlug,
  IconSchool,
  IconShoppingBag,
  IconToolsKitchen2,
  type Icon,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";

const drawings: Record<string, Icon> = {
  "dawat-restaurant": IconToolsKitchen2,
  "ultimate-tooth-station": IconDental,
  shikhaloy: IconSchool,
  "daily-mart": IconShoppingBag,
  "aangon-studio": IconArmchair,
  "an-nisas-world": IconHanger,
  "english-care": IconMessageLanguage,
  "family-realty": IconPlant2,
  "raihans-english-academy": IconBook2,
  "bindu-it": IconDeviceDesktop,
  bindutel: IconDeviceMobile,
  tsc: IconPlug,
  "cholo-academy": IconCertificate,
};

/**
 * What the client does, drawn half in pencil and half in ink. Hovering the parent
 * `group` inks the rest.
 */
export function ProjectArt({
  slug,
  dark,
  className,
  iconClassName = "h-[70%]",
}: {
  slug: string;
  dark?: boolean;
  className?: string;
  iconClassName?: string;
}) {
  const Drawing = drawings[slug];
  const icon = cn("w-auto", iconClassName);
  return (
    <div
      aria-hidden
      className={cn(
        "relative grid place-items-center overflow-hidden",
        dark
          ? "bg-ink bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:28px_28px] text-white/70"
          : "bg-draft text-foreground/60",
        className,
      )}
    >
      <Drawing stroke={0.4} strokeDasharray="0.5 0.75" className={icon} />
      <span className="absolute inset-0 grid place-items-center text-primary transition-[clip-path] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] [clip-path:inset(0_50%_0_0)] group-focus-within:[clip-path:inset(0)] group-hover:[clip-path:inset(0)] group-focus-visible:[clip-path:inset(0)]">
        <Drawing
          stroke={0.75}
          className={cn(icon, "drop-shadow-[0_0_14px_rgba(255,49,49,0.45)]")}
        />
      </span>
    </div>
  );
}
