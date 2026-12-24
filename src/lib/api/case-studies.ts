import type {
    CaseStudyDTO,
    CaseStudyStatus,
    CreateCaseStudyInput,
    UpdateCaseStudyInput,
} from '@/lib/case-study-schema';

export type { CaseStudyDTO };

/** react-query cache keys for case study data. */
export const caseStudyKeys = {
    all: ['case-studies'] as const,
    list: (status?: CaseStudyStatus | 'all') =>
        ['case-studies', 'list', status ?? 'all'] as const,
    detail: (id: string) => ['case-studies', 'detail', id] as const,
};

async function parse<T>(res: Response): Promise<T> {
    const data = (await res.json().catch(() => null)) as
        | (T & { error?: string })
        | null;

    if (!res.ok || !data) {
        throw new Error(data?.error || `Request failed (${res.status}).`);
    }
    return data;
}

export async function fetchCaseStudies(
    status?: CaseStudyStatus | 'all',
): Promise<CaseStudyDTO[]> {
    const query = status && status !== 'all' ? `?status=${status}` : '';
    const data = await parse<{ caseStudies: CaseStudyDTO[] }>(
        await fetch(`/api/case-studies${query}`, { cache: 'no-store' }),
    );
    return data.caseStudies;
}

export async function fetchCaseStudy(id: string): Promise<CaseStudyDTO> {
    const data = await parse<{ caseStudy: CaseStudyDTO }>(
        await fetch(`/api/case-studies/${id}`, { cache: 'no-store' }),
    );
    return data.caseStudy;
}

export async function createCaseStudy(input: CreateCaseStudyInput): Promise<CaseStudyDTO> {
    const data = await parse<{ caseStudy: CaseStudyDTO }>(
        await fetch('/api/case-studies', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(input),
        }),
    );
    return data.caseStudy;
}

export async function updateCaseStudy(
    id: string,
    input: UpdateCaseStudyInput,
): Promise<CaseStudyDTO> {
    const data = await parse<{ caseStudy: CaseStudyDTO }>(
        await fetch(`/api/case-studies/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(input),
        }),
    );
    return data.caseStudy;
}

export async function deleteCaseStudy(id: string): Promise<void> {
    await parse<{ ok: true }>(
        await fetch(`/api/case-studies/${id}`, { method: 'DELETE' }),
    );
}

export async function uploadImage(file: File): Promise<string> {
    const body = new FormData();
    body.append('file', file);
    const data = await parse<{ url: string }>(
        await fetch('/api/upload', { method: 'POST', body }),
    );
    return data.url;
}
