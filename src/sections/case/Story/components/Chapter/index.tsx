import type { ReactNode } from 'react';

import styles from './Chapter.module.scss';

import { toTwoDigits } from '@/lib/format';

type PropsT = {
    number: number;
    title: string;
    children: ReactNode;
};

export const Chapter = (props: PropsT) => {
    const { number, title, children } = props;

    return (
        <article className={styles.chapter}>
            <div className={styles.heading}>
                <span>{toTwoDigits(number)}</span>
                <h2>{title}</h2>
            </div>
            <div className={styles.body}>{children}</div>
        </article>
    );
};
