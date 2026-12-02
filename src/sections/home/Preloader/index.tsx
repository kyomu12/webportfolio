import { useLayoutEffect } from 'react';
import type { AnimationEvent } from 'react';

import styles from './Preloader.module.scss';

import { PROFILE } from '@/constants/profile';
import { INTRO_SEEN_CLASS, STORAGE_KEYS } from '@/constants/storage';

function skipIntroIfSeen() {
    try {
        if (sessionStorage.getItem(STORAGE_KEYS.introSeen)) {
            document.documentElement.classList.add(INTRO_SEEN_CLASS);
        }
    } catch {}
}

function rememberIntroSeen(event: AnimationEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;

    try {
        sessionStorage.setItem(STORAGE_KEYS.introSeen, 'true');
    } catch {}
}

export const Preloader = () => {
    useLayoutEffect(() => {
        skipIntroIfSeen();
    }, []);

    return (
        <div
            className={styles.preloader}
            aria-hidden="true"
            onAnimationEnd={rememberIntroSeen}
        >
            <div className={styles.top}>
                <span>{PROFILE.name} — портфолио</span>
                <span>Загружаю шрифт · wght 200 → 900</span>
            </div>
            <div className={styles.bottom}>
                <span className={styles.percent} />
                <span className={styles.bar} />
            </div>
        </div>
    );
};
