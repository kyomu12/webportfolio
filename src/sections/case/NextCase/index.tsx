import { Link } from 'react-router';

import styles from './NextCase.module.scss';

import { Footer } from '@/components/Footer';
import { Icon } from '@/components/Icon';
import { LiveLetters } from '@/components/Live';
import type { NextCaseLink } from '@/lib/projects';

type PropsT = {
    link: NextCaseLink;
};

export const NextCase = (props: PropsT) => {
    const { link } = props;

    return (
        <div className="container">
            <Link
                className={styles.nextCase}
                to={link.href}
            >
                <span className={styles.kicker}>
                    <span>Дальше</span>
                    <span>{link.kicker}</span>
                </span>
                <span className={styles.title}>
                    <span>
                        <LiveLetters
                            text={link.title}
                            preset="cta"
                        />
                    </span>
                    <Icon
                        name="arrowRight"
                        size={120}
                    />
                </span>
            </Link>
            <Footer
                linkHref="/"
                linkLabel="На главную"
            />
        </div>
    );
};
