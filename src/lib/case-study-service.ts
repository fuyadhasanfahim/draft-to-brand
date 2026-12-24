import { isValidObjectId } from 'mongoose';
import { connectDB } from '@/lib/db/connect';
import { CaseStudyModel, type CaseStudyDocument } from '@/models/case-study';
import { caseStudies } from '@/lib/data';
import type {
    CaseStudyDTO,
    CaseStudyStatus,
    CreateCaseStudyInput,
    UpdateCaseStudyInput,
} from '@/lib/case-study-schema';

/** Thrown when a slug collides with an existing case study. */
export class CaseStudySlugTakenError extends Error {
    constructor(slug: string) {
        super(`The slug "${slug}" is already in use.`);
        this.name = 'CaseStudySlugTakenError';
    }
}

type LeanCaseStudy = Partial<CaseStudyDocument> & { _id: unknown };

function toDTO(doc: LeanCaseStudy): CaseStudyDTO {
    return {
        id: String(doc._id),
        title: doc.title ?? '',
        slug: doc.slug ?? '',
        client: doc.client ?? '',
        industry: doc.industry ?? '',
        year: doc.year ?? '',
        summary: doc.summary ?? '',
        coverImage: doc.coverImage ?? '',
        metrics: (doc.metrics ?? []).map(({ value, label }) => ({ value, label })),
        content: doc.content ?? '',
        status: doc.status ?? 'draft',
        publishedAt: doc.publishedAt ? new Date(doc.publishedAt).toISOString() : null,
        seoTitle: doc.seoTitle ?? '',
        seoDescription: doc.seoDescription ?? '',
        createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : '',
        updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : '',
    };
}

/** The studies shown on /work, in the same shape as the ones from the admin. */
const builtIn: CaseStudyDTO[] = caseStudies.map((c) => ({
    id: c.slug,
    title: c.title,
    slug: c.slug,
    client: c.client,
    industry: c.industry,
    year: c.year,
    summary: c.summary,
    coverImage: c.image ?? '',
    metrics: c.metrics,
    content: `## Where they started\n\n${c.challenge}\n\n## What we did\n\n${c.strategy}\n\n## Where they are now\n\n${c.result}`,
    status: 'published',
    publishedAt: null,
    seoTitle: '',
    seoDescription: '',
    createdAt: '',
    updatedAt: '',
}));

function isDuplicateKeyError(error: unknown): boolean {
    return (
        typeof error === 'object' &&
        error !== null &&
        (error as { code?: number }).code === 11000
    );
}

export async function listCaseStudies(
    opts: { status?: CaseStudyStatus } = {},
): Promise<CaseStudyDTO[]> {
    await connectDB();
    const filter = opts.status ? { status: opts.status } : {};
    const docs = await CaseStudyModel.find(filter)
        .sort({ publishedAt: -1, createdAt: -1 })
        .lean<LeanCaseStudy[]>()
        .exec();
    return docs.map(toDTO);
}

/**
 * Everything the public pages show: published studies first, then the built-in
 * ones. Publishing a study with a built-in slug replaces the built-in version.
 */
export async function listPublishedCaseStudies(): Promise<CaseStudyDTO[]> {
    // Without a database the built-in studies still show
    const published = await listCaseStudies({ status: 'published' }).catch(() => []);
    const slugs = new Set(published.map((c) => c.slug));
    return [...published, ...builtIn.filter((c) => !slugs.has(c.slug))];
}

export async function getCaseStudyById(id: string): Promise<CaseStudyDTO | null> {
    if (!isValidObjectId(id)) return null;
    await connectDB();
    const doc = await CaseStudyModel.findById(id).lean<LeanCaseStudy>().exec();
    return doc ? toDTO(doc) : null;
}

export async function createCaseStudy(
    input: CreateCaseStudyInput,
): Promise<CaseStudyDTO> {
    await connectDB();
    try {
        const doc = await CaseStudyModel.create({
            ...input,
            publishedAt: input.status === 'published' ? new Date() : null,
        });
        return toDTO(doc.toObject() as LeanCaseStudy);
    } catch (error) {
        if (isDuplicateKeyError(error)) throw new CaseStudySlugTakenError(input.slug);
        throw error;
    }
}

export async function updateCaseStudy(
    id: string,
    input: UpdateCaseStudyInput,
): Promise<CaseStudyDTO | null> {
    if (!isValidObjectId(id)) return null;
    await connectDB();

    const current = await CaseStudyModel.findById(id).exec();
    if (!current) return null;

    const update: Record<string, unknown> = { ...input };
    // Unpublishing keeps publishedAt so a re-publish shows the original date.
    if (input.status === 'published' && !current.get('publishedAt')) {
        update.publishedAt = new Date();
    }

    try {
        const doc = await CaseStudyModel.findByIdAndUpdate(id, update, {
            new: true,
            runValidators: true,
        })
            .lean<LeanCaseStudy>()
            .exec();
        return doc ? toDTO(doc) : null;
    } catch (error) {
        if (isDuplicateKeyError(error)) {
            throw new CaseStudySlugTakenError(String(input.slug ?? ''));
        }
        throw error;
    }
}

/** Deletes a case study and returns its slug (or null if it did not exist). */
export async function deleteCaseStudy(id: string): Promise<string | null> {
    if (!isValidObjectId(id)) return null;
    await connectDB();
    const res = await CaseStudyModel.findByIdAndDelete(id)
        .lean<LeanCaseStudy>()
        .exec();
    return res?.slug ?? null;
}
