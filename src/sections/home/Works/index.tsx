import { Section } from '@/components/Section';
import type { SectionId } from '@/constants/sections';
import { getProjects } from '@/lib/projects';

import { WorkCard } from './components/WorkCard';

type PropsT = {
    id: SectionId;
};

export const Works = (props: PropsT) => {
    const { id } = props;
    const projects = getProjects();

    return (
        <Section
            id={id}
            itemsCount={projects.length}
        >
            {projects.map((project, index) => (
                <WorkCard
                    key={project.slug}
                    project={project}
                    number={index + 1}
                />
            ))}
        </Section>
    );
};
