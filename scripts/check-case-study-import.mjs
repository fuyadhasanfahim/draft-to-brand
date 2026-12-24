// Run: node scripts/check-case-study-import.mjs
import assert from 'node:assert/strict';
import { parseCaseStudyMarkdown as parse } from '../src/lib/case-study-import.ts';

// 1. Front matter: colons in titles, folded text, value/label pairs
assert.deepEqual(
    parse(`---
title: "Dental clinic: 45 bookings a month"
slug: tooth-station
client: The Ultimate Tooth Station
industry: Dental care
date: 2025-03-01
summary: >
  From no online presence
  to a full calendar.
cover: https://res.cloudinary.com/x/image/upload/a.jpg
metrics:
  - value: "45+"
    label: Monthly appointment inquiries
  - label: Meta Ad CTR
    value: 3.1%
seo_title: Dental marketing
meta description: How one clinic filled its calendar
tags: [dental, ads]
---

# Dental clinic: 45 bookings a month

## Where they started

Note: no page at all.
`),
    {
        title: 'Dental clinic: 45 bookings a month',
        slug: 'tooth-station',
        client: 'The Ultimate Tooth Station',
        industry: 'Dental care',
        year: '2025',
        summary: 'From no online presence to a full calendar.',
        coverImage: 'https://res.cloudinary.com/x/image/upload/a.jpg',
        metrics: [
            { value: '45+', label: 'Monthly appointment inquiries' },
            { value: '3.1%', label: 'Meta Ad CTR' },
        ],
        seoTitle: 'Dental marketing',
        seoDescription: 'How one clinic filled its calendar',
        content: '## Where they started\n\nNote: no page at all.',
    },
);

// 2. No front matter: labels, first paragraph and a numbers list
assert.deepEqual(
    parse(`\uFEFF# An offline shop goes online\r
\r
**Client:** An Nisa's World  \r
- **Industry**: Fashion\r
Year: 2024\r
\r
We built the page from the ground up.\r
\r
## Key Numbers\r
\r
- **+140%** page engagement\r
- Monthly DM inquiries: 3.2×\r
- 65% | Follower growth\r
\r
## What we did\r
\r
- Planned: 20 posts\r
`),
    {
        title: 'An offline shop goes online',
        client: "An Nisa's World",
        industry: 'Fashion',
        year: '2024',
        summary: 'We built the page from the ground up.',
        metrics: [
            { value: '+140%', label: 'page engagement' },
            { value: '3.2×', label: 'Monthly DM inquiries' },
            { value: '65%', label: 'Follower growth' },
        ],
        content: '## What we did\n\n- Planned: 20 posts',
    },
);

// 3. Numbers as a table, string metrics, Bangla text
assert.deepEqual(
    parse('# T\n\n## Metrics\n\n| Metric | Result |\n|---|---|\n| Sales | 3x |\n| অর্ডার | ২০০+ |\n\n## End\n\nok').metrics,
    [{ value: '3x', label: 'Sales' }, { value: '২০০+', label: 'অর্ডার' }],
);
assert.deepEqual(
    parse('---\nmetrics:\n  - "+65% Follower growth"\n  - Brand audit: Completed\n---\ntext').metrics,
    [{ value: '+65%', label: 'Follower growth' }, { value: 'Completed', label: 'Brand audit' }],
);

// 4. Nothing is lost: no fields means everything is content or summary
assert.deepEqual(parse(''), {});
assert.deepEqual(parse('Only text'), { content: 'Only text' });
assert.deepEqual(parse('> quote\n\nThen text'), { content: '> quote\n\nThen text' });
const long = `${'word '.repeat(80).trim()}.`;
assert.deepEqual(parse(`${long}\n\n## A\n\nb`), { content: `${long}\n\n## A\n\nb` });

console.log('case study import: ok');
