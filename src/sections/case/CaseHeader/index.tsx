import clsx from 'clsx';
import { Link } from 'react-router';

import styles from './CaseHeader.module.scss';

import { Icon } from '@/components/Icon';
import { Logo } from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { toTwoDigits } from '@/lib/format';

type PropsT = {
    number: number;
    worksCount: number;
};

export const CaseHeader = (props: PropsT) => {
    const { number, worksCount } = props;

    return (
        <header className={clsx('container', styles.header)}>
            <Link
                className={styles.back}
                to="/#works-commercial"
            >
                <Icon name="arrowLeft" />
                Все работы
            </Link>
            <Logo />
            <div className={styles.actions}>
                <span className={styles.counter}>
                    Работа {toTwoDigits(number)} / {toTwoDigits(worksCount)}
                </span>
                <ThemeToggle />
            </div>
        </header>
    );
};
