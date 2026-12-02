import { Link } from 'react-router';

import styles from './Logo.module.scss';

import { PROFILE } from '@/constants/profile';

export const Logo = () => {
    return (
        <Link
            className={styles.logo}
            to="/"
        >
            {PROFILE.name}
        </Link>
    );
};
