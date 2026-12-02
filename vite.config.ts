import { fileURLToPath } from 'node:url';

import { redact } from '@tanstack/redact/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(({ isSsrBuild }) => ({
    plugins: [react(), ...(isSsrBuild ? [] : [redact()])],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
    build: {
        outDir: 'dist',
        manifest: true,
    },
    server: {
        host: '127.0.0.1',
        port: 3000,
    },
}));
