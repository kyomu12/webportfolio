import Link from 'next/link';

import { PROFILE } from '@/constants/profile';

import styles from './Logo.module.scss';

export const Logo = () => {
    return (
        <Link
            className={styles.logo}
            href="/"
        >
            {PROFILE.name}
        </Link>
    );
};
