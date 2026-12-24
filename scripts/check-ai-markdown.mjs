// Run against a started site:
//   node scripts/check-ai-markdown.mjs http://localhost:3000
import assert from 'node:assert/strict';

const base = process.argv[2] ?? 'http://localhost:3000';
const pages = [
    '/',
    '/about',
    '/services',
    '/work',
    '/pricing',
    '/contact',
    '/tools',
    '/tools/pricing-calculator',
    '/case-studies',
    '/case-studies/ultimate-tooth-station',
];
const chrome =
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36';
const readers = {
    ChatGPT: { 'User-Agent': `${chrome}; compatible; ChatGPT-User/1.0; +https://openai.com/bot` },
    Claude: { 'User-Agent': 'Mozilla/5.0 (compatible; ClaudeBot/1.0; +claudebot@anthropic.com)' },
    'Accept header': { 'User-Agent': 'node', Accept: 'text/markdown, text/html;q=0.9' },
};
const visitors = {
    Chrome: { 'User-Agent': chrome, Accept: 'text/html,application/xhtml+xml,*/*;q=0.8' },
    Googlebot: { 'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' },
    Facebook: { 'User-Agent': 'facebookexternalhit/1.1' },
};

async function get(path, headers) {
    const res = await fetch(base + path, { headers, redirect: 'manual' });
    return { status: res.status, type: res.headers.get('content-type') ?? '', text: await res.text() };
}

for (const page of pages) {
    for (const [name, headers] of Object.entries(readers)) {
        const { status, type, text } = await get(page, headers);
        assert.equal(status, 200, `${name} ${page}`);
        assert.match(type, /^text\/markdown/, `${name} ${page}`);
        assert.match(text, /^# .+/, `${name} ${page}`);
        assert.doesNotMatch(text, /undefined|\[object Object\]/, `${name} ${page}`);
    }
    for (const [name, headers] of Object.entries(visitors)) {
        const { status, type } = await get(page, headers);
        assert.equal(status, 200, `${name} ${page}`);
        assert.match(type, /^text\/html/, `${name} ${page}`);
    }
}

// Anyone can open the Markdown files by address
for (const path of ['/llms.txt', '/services.md', '/case-studies/ultimate-tooth-station.md']) {
    assert.match((await get(path, visitors.Chrome)).type, /^text\/markdown/, path);
}

// An unknown page is still a 404, and the admin area never turns into Markdown
assert.equal((await get('/no-such-page', readers.Claude)).status, 404);
assert.equal((await get('/admin', readers.Claude)).status, 307);
assert.match((await get('/robots.txt', readers.Claude)).type, /^text\/plain/);

console.log(`AI readers get Markdown, everyone else gets the site: ok (${base})`);
