import type { Metadata } from "next";
import Link from "next/link";
import { IconPencilPlus } from "@tabler/icons-react";
import { requireAdmin } from "@/lib/auth/dal";
import { PageHeader } from "@/components/admin/page-header";
import { CaseStudyTable } from "@/components/admin/case-study-table";

export const metadata: Metadata = {
  title: "Case studies",
  robots: { index: false, follow: false },
};

export default async function AdminCaseStudiesPage() {
  await requireAdmin();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Case studies"
        description="Write, publish and manage the client stories on the Case Studies page."
        actions={
          <Link
            href="/admin/case-studies/new"
            aria-label="Write a new case study"
            title="Write a new case study"
            className="btn-primary"
          >
            <IconPencilPlus size={16} stroke={2} />
            New case study
          </Link>
        }
      />
      <CaseStudyTable />
    </div>
  );
}
