import clsx from 'clsx';
import type { ReactNode } from 'react';

import styles from './ArrowLink.module.scss';

import { AppLink } from '@/components/AppLink';
import { Icon } from '@/components/Icon';
import type { IconName } from '@/components/Icon';

type PropsT = {
    href: string;
    icon?: IconName;
    external?: boolean;
    className?: string;
    children: ReactNode;
};

export const ArrowLink = (props: PropsT) => {
    const { href, icon = 'arrowRight', external = false, className, children } = props;

    return (
        <AppLink
            className={clsx(styles.link, className)}
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noreferrer' : undefined}
        >
            {children}
            <Icon name={icon} />
        </AppLink>
    );
};
