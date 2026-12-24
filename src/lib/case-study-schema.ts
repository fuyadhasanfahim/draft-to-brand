import { z } from 'zod';

export const caseStudyStatuses = ['draft', 'published'] as const;
export type CaseStudyStatus = (typeof caseStudyStatuses)[number];

export const MAX_METRICS = 4;

export const slugSchema = z
    .string()
    .trim()
    .toLowerCase()
    .min(3, 'Slug must be at least 3 characters.')
    .max(120)
    .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        'Use lowercase letters, numbers, and single hyphens only.',
    );

// Field validators without defaults, shared by create and update. Defaults are
// added only on the create schema so an update PATCH never resurrects a field
// the caller did not send (zod `.partial()` still applies `.default()`).
const fields = {
    title: z.string().trim().min(3, 'Title is too short.').max(160),
    slug: slugSchema,
    client: z.string().trim().min(2, "Enter the client's name.").max(120),
    industry: z.string().trim().max(120),
    year: z.string().trim().max(20),
    summary: z.string().trim().max(300),
    // next/image and the CSP only allow Cloudinary, so any other host would break the page
    coverImage: z.union(
        [
            z.literal(''),
            z.url({ protocol: /^https$/, hostname: /^res\.cloudinary\.com$/ }),
        ],
        { error: 'Upload the cover image here. Links to other sites do not work.' },
    ),
    metrics: z
        .array(
            z.object({
                value: z.string().trim().min(1, 'Add the number.').max(24),
                label: z.string().trim().min(1, 'Say what it measures.').max(60),
            }),
        )
        .max(MAX_METRICS),
    content: z.string().trim().min(1, 'Write some content first.'),
    seoTitle: z.string().trim().max(70),
    seoDescription: z.string().trim().max(200),
    status: z.enum(caseStudyStatuses),
};

export const createCaseStudySchema = z.object({
    title: fields.title,
    slug: fields.slug,
    client: fields.client,
    industry: fields.industry.optional().default(''),
    year: fields.year.optional().default(''),
    summary: fields.summary.optional().default(''),
    coverImage: fields.coverImage.optional().default(''),
    metrics: fields.metrics.optional().default([]),
    content: fields.content,
    seoTitle: fields.seoTitle.optional().default(''),
    seoDescription: fields.seoDescription.optional().default(''),
    status: fields.status.optional().default('draft'),
});

export const updateCaseStudySchema = z.object(fields).partial();

/** Editor form shape: every field present, `status` handled by the submit button. */
export const caseStudyFormSchema = z.object(fields).omit({ status: true });

export type CaseStudyFormValues = z.infer<typeof caseStudyFormSchema>;
export type CreateCaseStudyInput = z.infer<typeof createCaseStudySchema>;
export type UpdateCaseStudyInput = z.infer<typeof updateCaseStudySchema>;

/** Serializable shape returned by the service and the API (dates as ISO strings). */
export type CaseStudyDTO = CaseStudyFormValues & {
    id: string;
    status: CaseStudyStatus;
    publishedAt: string | null;
    createdAt: string;
    updatedAt: string;
};
