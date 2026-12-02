import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

import { getRoutes, render } from '../dist-ssr/entry-server.js';

const DIST_DIR = path.resolve('dist');
const template = readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');

const escapeHtml = (value: string) =>
    value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

for (const route of getRoutes()) {
    const appHtml = render(route.path);
    const html = template
        .replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`)
        .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(route.title)}</title>`)
        .replace(
            /<meta\s+name="description"\s+content="[^"]*"/,
            () => `<meta name="description" content="${escapeHtml(route.description)}"`
        );

    if (route.path === '/') {
        writeFileSync(path.join(DIST_DIR, 'index.html'), html);
    } else {
        const outDir = path.join(DIST_DIR, route.path);

        mkdirSync(outDir, { recursive: true });
        writeFileSync(path.join(DIST_DIR, `${route.path}.html`), html);
        writeFileSync(path.join(outDir, 'index.html'), html);
    }

    console.log(`prerendered ${route.path}`);
}

const notFoundHtml = template.replace(
    '<div id="root"></div>',
    () => `<div id="root">${render('/__not-found__')}</div>`
);

writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml);
console.log('prerendered 404');
