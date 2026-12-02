import clsx from 'clsx';
import { useState } from 'react';

import styles from './ScreenshotImage.module.scss';

type PropsT = {
    src: string;
    alt: string;
};

type LoadState = 'loading' | 'loaded' | 'error';

export const ScreenshotImage = (props: PropsT) => {
    const { src, alt } = props;
    const [state, setState] = useState<LoadState>('loading');

    const checkComplete = (image: HTMLImageElement | null) => {
        if (image?.complete) setState(image.naturalWidth > 0 ? 'loaded' : 'error');
    };

    return (
        <span className={styles.frame}>
            <span
                className={clsx(styles.placeholder, state !== 'loading' && styles.done)}
                aria-hidden="true"
            />
            <img
                ref={checkComplete}
                className={clsx(styles.image, state === 'loaded' && styles.loaded)}
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                onLoad={() => setState('loaded')}
                onError={() => setState('error')}
            />
            {state === 'error' && <span className={styles.error}>Скриншот не загрузился</span>}
        </span>
    );
};
