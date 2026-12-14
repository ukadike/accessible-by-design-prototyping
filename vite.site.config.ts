import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const site = (page: string) => path.resolve(__dirname, 'src/site', page);

// Public no-code site, deployed to GitHub Pages. Relative base so it works
// at ukadike.github.io/accessible-by-design-prototyping/ and in local preview.
export default defineConfig({
  root: 'src/site',
  base: './',
  build: {
    outDir: '../../dist-site',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: site('index.html'),
        'website-check': site('website-check.html'),
        'pdf-check': site('pdf-check.html'),
        'p5-check': site('p5-check.html'),
        'access-agent-consent': site('access-agent-consent.html'),
        'neuralese-garden-studio': site('neuralese-garden-studio.html'),
        'classes/class-01': site('classes/class-01.html'),
        'classes/class-02': site('classes/class-02.html'),
        'classes/class-03': site('classes/class-03.html'),
        'classes/class-04': site('classes/class-04.html'),
        'classes/class-05': site('classes/class-05.html'),
        'classes/class-06': site('classes/class-06.html'),
        'classes/class-07': site('classes/class-07.html'),
        'classes/class-08': site('classes/class-08.html'),
        'classes/class-09': site('classes/class-09.html'),
        'classes/class-10': site('classes/class-10.html'),
        'classes/class-11': site('classes/class-11.html'),
        'classes/class-12': site('classes/class-12.html'),
        about: site('about.html'),
      },
    },
  },
});
