import styles from './Live.module.scss';

import type { LivePreset } from '@/components/LiveType/livetype';

type LiveWordProps = {
    text: string;
    preset: Extract<LivePreset, 'word' | 'year'>;
};

export const LiveWord = (props: LiveWordProps) => {
    const { text, preset } = props;

    return (
        <span
            className={styles.word}
            data-text={text}
        >
            <span data-live-preset={preset}>{text}</span>
        </span>
    );
};

type LiveLettersProps = {
    text: string;
    preset: Extract<LivePreset, 'title' | 'cta'>;
};

export const LiveLetters = (props: LiveLettersProps) => {
    const { text, preset } = props;

    return [...text].map((letter, index) => (
        <span
            key={index}
            data-live-preset={preset}
        >
            {letter}
        </span>
    ));
};
