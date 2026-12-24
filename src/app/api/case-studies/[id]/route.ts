import { NextResponse } from 'next/server';
import { getCurrentAdmin } from '@/lib/auth/dal';
import { updateCaseStudySchema } from '@/lib/case-study-schema';
import {
    deleteCaseStudy,
    getCaseStudyById,
    updateCaseStudy,
    CaseStudySlugTakenError,
} from '@/lib/case-study-service';
import { revalidateCaseStudies } from '@/lib/case-study-revalidate';

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
    const admin = await getCurrentAdmin();
    if (!admin) {
        return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const { id } = await params;
    const caseStudy = await getCaseStudyById(id);
    if (!caseStudy) {
        return NextResponse.json({ error: 'Not found.' }, { status: 404 });
    }
    return NextResponse.json({ caseStudy });
}

export async function PATCH(request: Request, { params }: Params) {
    const admin = await getCurrentAdmin();
    if (!admin) {
        return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const body = await request.json().catch(() => null);
    const parsed = updateCaseStudySchema.safeParse(body);
    if (!parsed.success || Object.keys(parsed.data).length === 0) {
        return NextResponse.json(
            { error: 'Invalid update.', issues: parsed.success ? [] : parsed.error.issues },
            { status: 400 },
        );
    }

    const { id } = await params;
    try {
        const caseStudy = await updateCaseStudy(id, parsed.data);
        if (!caseStudy) {
            return NextResponse.json({ error: 'Not found.' }, { status: 404 });
        }
        revalidateCaseStudies(caseStudy.slug);
        return NextResponse.json({ caseStudy });
    } catch (error) {
        if (error instanceof CaseStudySlugTakenError) {
            return NextResponse.json({ error: error.message }, { status: 409 });
        }
        console.error('Failed to update case study:', error);
        return NextResponse.json(
            { error: 'Could not update the case study right now.' },
            { status: 502 },
        );
    }
}

export async function DELETE(_request: Request, { params }: Params) {
    const admin = await getCurrentAdmin();
    if (!admin) {
        return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const { id } = await params;
    const removedSlug = await deleteCaseStudy(id);
    if (!removedSlug) {
        return NextResponse.json({ error: 'Not found.' }, { status: 404 });
    }
    revalidateCaseStudies(removedSlug);
    return NextResponse.json({ ok: true });
}
