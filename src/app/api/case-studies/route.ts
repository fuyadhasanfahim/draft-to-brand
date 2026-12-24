import { NextResponse } from 'next/server';
import { getCurrentAdmin } from '@/lib/auth/dal';
import { createCaseStudySchema, caseStudyStatuses, type CaseStudyStatus } from '@/lib/case-study-schema';
import { createCaseStudy, listCaseStudies, CaseStudySlugTakenError } from '@/lib/case-study-service';
import { revalidateCaseStudies } from '@/lib/case-study-revalidate';

export async function GET(request: Request) {
    const admin = await getCurrentAdmin();
    if (!admin) {
        return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const statusParam = new URL(request.url).searchParams.get('status');
    const status =
        statusParam && (caseStudyStatuses as readonly string[]).includes(statusParam)
            ? (statusParam as CaseStudyStatus)
            : undefined;

    try {
        const caseStudies = await listCaseStudies({ status });
        return NextResponse.json({ caseStudies });
    } catch (error) {
        console.error('Failed to list case studies:', error);
        return NextResponse.json(
            { error: 'Could not load case studies right now.' },
            { status: 502 },
        );
    }
}

export async function POST(request: Request) {
    const admin = await getCurrentAdmin();
    if (!admin) {
        return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const body = await request.json().catch(() => null);
    const parsed = createCaseStudySchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json(
            { error: 'Invalid case study data.', issues: parsed.error.issues },
            { status: 400 },
        );
    }

    try {
        const caseStudy = await createCaseStudy(parsed.data);
        revalidateCaseStudies(caseStudy.slug);
        return NextResponse.json({ caseStudy }, { status: 201 });
    } catch (error) {
        if (error instanceof CaseStudySlugTakenError) {
            return NextResponse.json({ error: error.message }, { status: 409 });
        }
        console.error('Failed to create case study:', error);
        return NextResponse.json(
            { error: 'Could not save the case study right now.' },
            { status: 502 },
        );
    }
}
