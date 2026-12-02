import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

import matter from 'gray-matter';
import * as z from 'zod';

import { projectSchema } from '../src/lib/projects/schema';
import type { Project } from '../src/lib/projects/types';

const PROJECTS_DIR = path.resolve('src/content/projects');
const OUT_FILE = path.resolve('src/content/generated.ts');

function readProject(slug: string): Project {
    const file = path.join(PROJECTS_DIR, slug, 'index.md');
    const result = projectSchema.safeParse(matter(readFileSync(file, 'utf8')).data);

    if (!result.success) {
        throw new Error(`src/content/projects/${slug}/index.md\n${z.prettifyError(result.error)}`);
    }

    return { slug, ...result.data };
}

const projects = readdirSync(PROJECTS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('_'))
    .map((entry) => readProject(entry.name))
    .sort((first, second) => first.order - second.order);

const source = `// Сгенерировано scripts/gen-content.ts — не редактировать вручную.
import type { Project } from '../lib/projects/types';

export const GENERATED_PROJECTS: Project[] = ${JSON.stringify(projects, null, 4)};
`;

mkdirSync(path.dirname(OUT_FILE), { recursive: true });
writeFileSync(OUT_FILE, source);
console.log(`generated ${projects.length} projects -> ${path.relative(process.cwd(), OUT_FILE)}`);
