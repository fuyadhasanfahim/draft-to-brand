import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/dal";
import { getCaseStudyById } from "@/lib/case-study-service";
import { CaseStudyForm } from "@/components/admin/case-study-form";

export const metadata: Metadata = {
  title: "Edit case study",
  robots: { index: false, follow: false },
};

export default async function EditCaseStudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const caseStudy = await getCaseStudyById(id);
  if (!caseStudy) notFound();

  return <CaseStudyForm mode="edit" caseStudy={caseStudy} />;
}
