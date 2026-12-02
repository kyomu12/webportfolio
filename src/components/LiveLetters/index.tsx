import type { LivePreset } from '@/components/LiveType/types';

type PropsT = {
    text: string;
    preset: Extract<LivePreset, 'title' | 'cta'>;
};

export const LiveLetters = (props: PropsT) => {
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
