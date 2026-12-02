import clsx from 'clsx';

import styles from './Footer.module.scss';

import { AppLink } from '@/components/AppLink';
import { PROFILE } from '@/constants/profile';

type PropsT = {
    linkHref: string;
    linkLabel: string;
    className?: string;
};

export const Footer = (props: PropsT) => {
    const { linkHref, linkLabel, className } = props;

    return (
        <footer className={clsx(styles.footer, className)}>
            <span>
                © {new Date().getFullYear()} {PROFILE.name}
            </span>
            <AppLink href={linkHref}>{linkLabel}</AppLink>
        </footer>
    );
};
