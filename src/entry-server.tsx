import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';

import { App } from './App';

import { PROFILE } from '@/constants/profile';
import { toTwoDigits } from '@/lib/format';
import { getCasePage, getProjects } from '@/lib/projects';

export function render(url: string) {
    return renderToString(
        <StaticRouter location={url}>
            <App />
        </StaticRouter>
    );
}

export function getRoutes() {
    const routes = [
        {
            path: '/',
            title: `${PROFILE.name} — портфолио`,
            description: PROFILE.description,
        },
    ];

    for (const project of getProjects()) {
        if (!project.case) continue;

        const page = getCasePage(project.slug);

        if (!page) continue;

        routes.push({
            path: `/cases/${project.slug}`,
            title: `Кейс ${toTwoDigits(page.number)} — ${project.title}`,
            description: project.summary,
        });
    }

    return routes;
}
