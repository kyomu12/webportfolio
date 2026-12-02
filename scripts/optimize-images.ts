import fs from 'node:fs/promises';
import path from 'node:path';

import sharp from 'sharp';

const PUBLIC_DIR = path.resolve('public');

async function optimizeDirectory(directory: string): Promise<void> {
    const entries = await fs.readdir(directory, {
        withFileTypes: true,
    });

    for (const entry of entries) {
        const filePath = path.join(directory, entry.name);

        if (entry.isDirectory()) {
            await optimizeDirectory(filePath);
            continue;
        }

        if (!/\.(jpe?g|png)$/i.test(entry.name)) continue;

        const outputPath = `${filePath.replace(/\.(jpe?g|png)$/i, '')}.webp`;
        const tempPath = `${outputPath}.tmp`;

        try {
            await sharp(filePath)
                .rotate()
                .webp({
                    quality: 82,
                    effort: 5,
                })
                .toFile(tempPath);

            await fs.rename(tempPath, outputPath);
            await fs.unlink(filePath);
        } catch (error) {
            await fs.rm(tempPath, { force: true });
            console.error(`Failed to optimize ${filePath}:`, error);
        }
    }
}

optimizeDirectory(PUBLIC_DIR).catch((error: unknown) => {
    console.error('Image optimization failed:', error);
    process.exitCode = 1;
});
