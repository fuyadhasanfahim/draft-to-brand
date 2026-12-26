import { PageHero } from "@/components/shared/page-hero";
import { HomeCta } from "@/components/home/cta";
import { TeamLineup } from "@/components/team/team-lineup";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Team",
  description:
    "The people behind Draft To Brand: strategy, content, and tracking and analytics from one team in Bangladesh.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <>
      <PageHero
        lines={["The people who", "do the work"]}
        intro="One team plans the strategy, makes the content and measures what it did."
      >
        <div className="mt-36 lg:mt-40">
          <TeamLineup />
        </div>
      </PageHero>

      <div className="pt-20 md:pt-28">
        <HomeCta />
      </div>
    </>
  );
}
