import { pluralize, toTwoDigits } from '@/lib/format';

import type { NextCaseLink, Project } from './types';

const WORK_FORMS = { one: 'работа', few: 'работы', many: 'работ' };

export function getNextCaseLink(project: Project, projects: Project[]): NextCaseLink {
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
