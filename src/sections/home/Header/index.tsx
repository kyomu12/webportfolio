import clsx from 'clsx';

import styles from './Header.module.scss';

import { Logo } from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SECTIONS } from '@/constants/sections';
import { toTwoDigits } from '@/lib/format';

export const Header = () => {
    return (
        <header
            id="top"
            className={clsx('container', styles.header)}
        >
            <Logo />
            <nav
                className={styles.navigation}
                aria-label="Разделы"
            >
                {SECTIONS.map((section, index) => (
                    <a
                        key={section.id}
                        className={styles.link}
                        href={`#${section.id}`}
                    >
                        <small>{toTwoDigits(index + 1)}</small>
                        <span className={styles.roll}>
                            <span data-text={section.label}>{section.label}</span>
                        </span>
                    </a>
                ))}
            </nav>
            <ThemeToggle />
        </header>
    );
};
