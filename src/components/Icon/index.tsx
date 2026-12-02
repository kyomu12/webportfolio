const ICON_PATHS = {
    arrowRight: 'M4 12h15M13 6l6 6-6 6',
    arrowLeft: 'M20 12H5M11 6l-6 6 6 6',
    external: 'M7 17L17 7M9 7h8v8',
} as const;

export type IconName = keyof typeof ICON_PATHS;

type PropsT = {
    name: IconName;
    size?: number;
};

export const Icon = (props: PropsT) => {
    const { name, size = 18 } = props;

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d={ICON_PATHS[name]} />
        </svg>
    );
};
