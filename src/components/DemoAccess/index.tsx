import clsx from 'clsx';

import styles from './DemoAccess.module.scss';

import type { DemoAccess as DemoAccessData } from '@/lib/projects';

type PropsT = {
    demo: DemoAccessData;
    className?: string;
};

export const DemoAccess = (props: PropsT) => {
    const { demo, className } = props;

    return (
        <dl className={clsx(styles.demo, className)}>
            <dt>Гостевой вход</dt>
            <dd>{demo.login}</dd>
            <dd>{demo.password}</dd>
        </dl>
    );
};
