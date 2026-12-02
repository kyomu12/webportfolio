import { getNextCaseLink } from './getNextCaseLink';
import { getProjects } from './getProjects';
import type { CasePageData } from './types';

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
