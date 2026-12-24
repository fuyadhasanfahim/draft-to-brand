import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/dal";
import { CaseStudyForm } from "@/components/admin/case-study-form";

export const metadata: Metadata = {
  title: "New case study",
  robots: { index: false, follow: false },
};

export default async function NewCaseStudyPage() {
  await requireAdmin();
  return <CaseStudyForm mode="create" />;
}
