import type { CaseStudyFormValues } from './case-study-schema';

/** Text fields a file can name, with the other names people give them. */
const aliases: Record<string, string[]> = {
    title: ['title', 'headline', 'heading'],
    slug: ['slug', 'url', 'permalink'],
    client: ['client', 'clientname', 'customer', 'brand', 'company', 'business'],
    industry: ['industry', 'sector', 'category', 'niche'],
    year: ['year', 'date'],
    summary: ['summary', 'excerpt', 'description', 'subtitle', 'tldr'],
    coverImage: ['coverimage', 'cover', 'image', 'thumbnail', 'featuredimage'],
    metrics: ['metrics', 'keymetrics', 'numbers', 'keynumbers', 'keyresults', 'stats', 'kpis'],
    seoTitle: ['seotitle', 'metatitle'],
    seoDescription: ['seodescription', 'metadescription'],
};

type Field = keyof CaseStudyFormValues;
type Metric = CaseStudyFormValues['metrics'][number];

function toField(name: string): Field | undefined {
    const key = name.toLowerCase().replace(/[^a-z]/g, '');
    return Object.keys(aliases).find((f) => aliases[f].includes(key)) as
        | Field
        | undefined;
}

/** Drops quotes, bold marks and inline code around a value. */
function clean(value: string): string {
    return value
        .trim()
        .replace(/^(["'])(.*)\1$/, '$2')
        .replace(/\*\*|__|`/g, '')
        .trim();
}

const digit = /[\d০-৯]/;
const amount = String.raw`[+\-−~<>]?\s?[৳$€£]?[\d০-৯][\d০-৯.,]*\s?(?:%|[x×kKmM]\b|×)?\+?`;

/** "+140% page engagement", "Page engagement: +140%" or "+140% | Page engagement" */
function toMetric(line: string): Metric | null {
    const text = clean(line.replace(/^\s*[-*+]\s+/, '').replace(/^\||\|$/g, ''));

    const pair = text.match(/^(.+?)\s*(\||:\s)\s*([^|]+)$/);
    if (pair) {
        const [a, b] = [clean(pair[1]), clean(pair[3])];
        const firstIsValue =
            digit.test(a) === digit.test(b) ? pair[2] === '|' : digit.test(a);
        return firstIsValue ? { value: a, label: b } : { value: b, label: a };
    }

    const lead = text.match(new RegExp(`^(${amount})\\s+(.+)$`));
    if (lead) return { value: lead[1].trim(), label: lead[2] };
    const tail = text.match(new RegExp(`^(.+?)\\s+(${amount})$`));
    if (tail) return { value: tail[2].trim(), label: tail[1] };
    return null;
}

/** The indented lines under `metrics:`, as strings or as value / label pairs. */
function toMetrics(lines: string[]): Metric[] {
    const metrics: Metric[] = [];
    let open: Partial<Metric> = {};
    for (const line of lines) {
        const part = line.match(/^\s*(-\s+)?["']?(value|label)["']?\s*:\s*(.+)$/i);
        if (part) {
            if (part[1]) open = {};
            open[part[2].toLowerCase() as keyof Metric] = clean(part[3]);
            if (open.value && open.label) metrics.push(open as Metric);
        } else if (line.trim()) {
            const metric = toMetric(line);
            if (metric) metrics.push(metric);
        }
    }
    return metrics;
}

/** Reads the simple YAML people write between the `---` lines. */
function readFrontmatter(text: string): Partial<CaseStudyFormValues> {
    const found: Partial<CaseStudyFormValues> = {};
    const lines = text.split('\n');

    for (let i = 0; i < lines.length; i++) {
        const entry = lines[i].match(/^([A-Za-z][\w -]*?)\s*:\s*(.*)$/);
        const field = entry && toField(entry[1]);
        if (!entry || !field) continue;

        // Everything indented (or listed) under this key belongs to it
        const block: string[] = [];
        while (i + 1 < lines.length && /^(\s+\S|\s*-\s|\s*$)/.test(lines[i + 1])) {
            block.push(lines[++i]);
        }

        if (field === 'metrics') {
            const inline = entry[2].replace(/^\[|\]$/g, '').split(/,\s+/);
            found.metrics = toMetrics(entry[2] ? inline : block);
        } else {
            const folded = /^[>|][+-]?$/.test(entry[2]) || !entry[2];
            const value = folded ? block.map((l) => l.trim()).join(' ') : entry[2];
            if (value.trim()) Object.assign(found, { [field]: clean(value) });
        }
    }
    return found;
}

/**
 * Picks the case study fields out of a markdown file. Fields come from the
 * block between `---` lines, from "**Client:** Name" lines at the top, from the
 * first heading (title), the first paragraph (summary) and a "Key numbers"
 * section. Whatever is left is the content.
 */
export function parseCaseStudyMarkdown(
    source: string,
): Partial<CaseStudyFormValues> {
    let body = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').trimStart();
    let found: Partial<CaseStudyFormValues> = {};

    const front = body.match(/^---[ \t]*\n([\s\S]*?)\n---[ \t]*(?:\n|$)/);
    if (front) {
        found = readFrontmatter(front[1]);
        body = body.slice(front[0].length).trimStart();
    }

    // The page prints the title itself, so the heading leaves the content
    const heading = body.match(/^#[ \t]+(.+?)[ \t#]*(?:\n|$)/);
    if (heading) {
        found.title ??= clean(heading[1]);
        body = body.slice(heading[0].length).trimStart();
    }

    // "**Client:** Name" lines before the first section
    const firstSection = body.search(/^#{1,6}\s/m);
    const top = firstSection < 0 ? body : body.slice(0, firstSection);
    const kept = top.split('\n').filter((line) => {
        const label = line.match(
            /^\s*(?:[-*+]\s+)?(?:\*\*|__)?([A-Za-z][A-Za-z ]{1,20}?)(?:\*\*|__)?\s*:\s*(?:\*\*|__)?\s*(\S.*)$/,
        );
        const field = label && toField(label[1]);
        if (!label || !field || field === 'metrics') return true;
        found = { [field]: clean(label[2]), ...found };
        return false;
    });

    const intro = kept.join('\n').trim();
    const [first, ...others] = intro.split(/\n\s*\n/);
    const isProse = /^[^\s#>|!<`\-*+\d]/.test(first) || /^\*\*/.test(first);
    const hasMore = others.length > 0 || firstSection >= 0;
    let rest = intro;
    if (!found.summary && isProse && hasMore && first.length <= 300) {
        found.summary = clean(first.replace(/\s*\n\s*/g, ' '));
        rest = others.join('\n\n');
    }
    body = `${rest}\n\n${firstSection < 0 ? '' : body.slice(firstSection)}`.trim();

    // A "Key numbers" list or table becomes the metrics, so it is not shown twice
    if (!found.metrics?.length) {
        const sections = body.split(/^(?=#{1,6}\s)/m);
        const at = sections.findIndex(
            (s) => toField(s.match(/^#{1,6}\s+(.+)/)?.[1] ?? '') === 'metrics',
        );
        const lines = at < 0 ? [] : sections[at].split('\n').slice(1).filter((l) => l.trim());
        const divider = lines.findIndex((l) => /^\s*\|?[\s:|-]+\|?\s*$/.test(l));
        const rows = lines.slice(divider + 1);
        const metrics = rows.map(toMetric).filter((m) => m !== null);
        if (metrics.length) {
            found.metrics = metrics;
            if (metrics.length === rows.length) sections.splice(at, 1);
        }
        body = sections.join('').trim();
    }

    const year = found.year?.match(/\d{4}/);
    if (year) found.year = year[0];
    if (body) found.content = body;
    return found;
}
