import { revalidatePath } from 'next/cache';

/** Refresh the public case study pages after a create / update / delete. */
export function revalidateCaseStudies(slug?: string): void {
    revalidatePath('/case-studies');
    if (slug) revalidatePath(`/case-studies/${slug}`);
}
