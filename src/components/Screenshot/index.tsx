import clsx from 'clsx';

import styles from './Screenshot.module.scss';
import { ScreenshotImage } from './ScreenshotImage';

import { ScreenshotMock } from '@/components/ScreenshotMock';
import type { Screen } from '@/lib/projects';

type PropsT = {
    screen: Screen;
    alt: string;
    fullWidth?: boolean;
    className?: string;
};

export const Screenshot = (props: PropsT) => {
    const { screen, alt, fullWidth = false, className } = props;
    const isMock = screen.type === 'mock';

    return (
        <div
            className={clsx(
                styles.screenshot,
                isMock && styles[screen.name],
                fullWidth && styles.fullWidth,
                className
            )}
            role={isMock ? 'img' : undefined}
            aria-label={isMock ? alt : undefined}
        >
            {isMock ? (
                <ScreenshotMock
                    name={screen.name}
                    fullWidth={fullWidth}
                />
            ) : (
                <ScreenshotImage
                    src={screen.src}
                    alt={alt}
                />
            )}
        </div>
    );
};
