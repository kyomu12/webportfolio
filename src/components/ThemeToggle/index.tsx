import { useSyncExternalStore } from 'react';

import { isDarkTheme, subscribeToTheme, toggleTheme } from './theme';
import styles from './ThemeToggle.module.scss';

export const ThemeToggle = () => {
    const isDark = useSyncExternalStore(subscribeToTheme, isDarkTheme, () => false);

    return (
        <button
            className={styles.button}
            type="button"
            aria-label="Тёмная тема"
            aria-pressed={isDark}
            onClick={toggleTheme}
        >
            <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                aria-hidden="true"
            >
                <circle
                    cx="12"
                    cy="12"
                    r="8"
                />
                <path d="M12 4a8 8 0 0 1 0 16z" />
            </svg>
        </button>
    );
};
