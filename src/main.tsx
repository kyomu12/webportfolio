import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';

import { App } from './App';
import '@fontsource-variable/unbounded';
import '@fontsource-variable/golos-text';
import '@fontsource-variable/martian-mono';
import './styles/globals.scss';

const container = document.getElementById('root');

if (!container) throw new Error('Root element not found');

const app = (
    <BrowserRouter>
        <App />
    </BrowserRouter>
);

if (container.hasChildNodes()) {
    hydrateRoot(container, app);
} else {
    createRoot(container).render(app);
}
