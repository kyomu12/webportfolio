import { useEffect } from 'react';
import { useLocation } from 'react-router';

import { startLiveType } from './livetype';

export const LiveType = () => {
    const { pathname } = useLocation();

    useEffect(() => startLiveType(), [pathname]);

    return null;
};
