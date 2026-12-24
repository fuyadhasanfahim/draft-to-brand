import Link from "next/link";
import { PageHero } from "@/components/shared/page-hero";

export default function CaseStudyNotFound() {
  return (
    <PageHero
      lines={["This case study", "is not here"]}
      intro="The link may be wrong, or we may have taken it down."
    >
      <Link href="/case-studies" className="btn-accent mt-9">
        See all case studies
      </Link>
    </PageHero>
  );
}
