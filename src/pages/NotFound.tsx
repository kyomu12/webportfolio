import { Link } from 'react-router';

import styles from './NotFound.module.scss';

export const NotFoundPage = () => {
    return (
        <main className={styles.page}>
            <p className={styles.code}>404</p>
            <p className={styles.text}>Страница не найдена</p>
            <Link
                className={styles.link}
                to="/"
            >
                На главную
            </Link>
        </main>
    );
};
