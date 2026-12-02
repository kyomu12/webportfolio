import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router';

type PropsT = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
    href: string;
    children: ReactNode;
};

const isRoutable = (href: string) => href.startsWith('/') && !href.startsWith('//');

export const AppLink = (props: PropsT) => {
    const { href, children, ...rest } = props;

    if (!isRoutable(href)) {
        return (
            <a
                href={href}
                {...rest}
            >
                {children}
            </a>
        );
    }

    return (
        <Link
            to={href}
            {...rest}
        >
            {children}
        </Link>
    );
};
