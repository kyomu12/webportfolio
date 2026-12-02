import { useEffect } from 'react';
import { useParams } from 'react-router';

import { NotFoundPage } from './NotFound';

import { Screenshot } from '@/components/Screenshot';
import { toTwoDigits } from '@/lib/format';
import { getCasePage } from '@/lib/projects';
import { CaseHeader } from '@/sections/case/CaseHeader';
import { CaseHero } from '@/sections/case/CaseHero';
import { Gallery } from '@/sections/case/Gallery';
import { NextCase } from '@/sections/case/NextCase';
import { Story } from '@/sections/case/Story';

export const CasePage = () => {
    const { slug } = useParams();
    const pageData = slug ? getCasePage(slug) : undefined;

    useEffect(() => {
        if (!pageData) return;

        document.title = `Кейс ${toTwoDigits(pageData.number)} — ${pageData.project.title}`;
        document
            .querySelector('meta[name="description"]')
            ?.setAttribute('content', pageData.project.summary);
    }, [pageData]);

    if (!pageData) return <NotFoundPage />;

    const { project, caseStudy, number, worksCount, nextLink } = pageData;

    return (
        <>
            <CaseHeader
                number={number}
                worksCount={worksCount}
            />
            <main>
                <CaseHero
                    number={number}
                    project={project}
                    caseStudy={caseStudy}
                />
                <div className="container">
                    <Screenshot
                        screen={project.cover}
                        alt={project.title}
                        fullWidth
                    />
                </div>
                <Story caseStudy={caseStudy} />
                <Gallery
                    projectTitle={project.title}
                    screens={caseStudy.gallery}
                />
                <NextCase link={nextLink} />
            </main>
        </>
    );
};
