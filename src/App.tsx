import { Route, Routes } from 'react-router';

import { LiveType } from '@/components/LiveType';
import { ScrollRail } from '@/components/ScrollRail';
import { ScrollToTop } from '@/components/ScrollToTop';
import { CasePage } from '@/pages/Case';
import { HomePage } from '@/pages/Home';
import { NotFoundPage } from '@/pages/NotFound';

export const App = () => {
    return (
        <>
            <ScrollRail />
            <LiveType />
            <ScrollToTop />
            <Routes>
                <Route
                    path="/"
                    element={<HomePage />}
                />
                <Route
                    path="/cases/:slug"
                    element={<CasePage />}
                />
                <Route
                    path="*"
                    element={<NotFoundPage />}
                />
            </Routes>
        </>
    );
};
