import type { CasePageData, NextCaseLink, Project, ProjectLink } from './types';

import { PROJECT_KINDS } from '@/constants/projectKinds';
import { GENERATED_PROJECTS } from '@/content/generated';
import { pluralize, toTwoDigits } from '@/lib/format';

const WORK_FORMS = { one: 'работа', few: 'работы', many: 'работ' };

export function getProjects(): Project[] {
    return [...GENERATED_PROJECTS].sort(
        (first, second) =>
            PROJECT_KINDS.indexOf(first.kind) - PROJECT_KINDS.indexOf(second.kind) ||
            first.order - second.order
    );
}

export function getSiteLink(project: Project): ProjectLink | undefined {
    if (!project.url) return undefined;

    return { href: project.url, label: project.urlLabel ?? 'Попробовать', external: true };
}

export function getProjectLinks(project: Project): ProjectLink[] {
    const links: ProjectLink[] = [];

    if (project.case) {
        links.push({ href: `/cases/${project.slug}`, label: 'Смотреть кейс', external: false });
    }

    const siteLink = getSiteLink(project);

    if (siteLink) links.push(siteLink);

    return links;
}

function getNextCaseLink(project: Project, projects: Project[]): NextCaseLink {
    const kindProjects = projects.filter((item) => item.kind === project.kind);
    const caseProjects = kindProjects.filter((item) => item.case);
    const nextProject = caseProjects[(caseProjects.indexOf(project) + 1) % caseProjects.length];

    if (nextProject === project) {
        return {
            href: `/#works-${project.kind}`,
            kicker: `${kindProjects.length} ${pluralize(kindProjects.length, WORK_FORMS)}`,
            title: project.kind === 'commercial' ? 'Все коммерческие работы' : 'Все личные проекты',
        };
    }

    return {
        href: `/cases/${nextProject.slug}`,
        kicker: `Кейс ${toTwoDigits(kindProjects.indexOf(nextProject) + 1)}`,
        title: nextProject.title,
    };
}

export function getCasePage(slug: string): CasePageData | undefined {
    const projects = getProjects();
    const project = projects.find((item) => item.slug === slug);

    if (!project?.case) return undefined;

    const kindProjects = projects.filter((item) => item.kind === project.kind);

    return {
        project,
        caseStudy: project.case,
        number: kindProjects.indexOf(project) + 1,
        worksCount: kindProjects.length,
        nextLink: getNextCaseLink(project, projects),
    };
}
