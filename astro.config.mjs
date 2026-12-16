import { defineConfig } from 'astro/config';
import { norgPlugin } from 'vite-plugin-norg';

export default defineConfig({
  site: 'https://ducktapeman35.github.io',
  output: 'static',
  vite: {
    plugins: [
      norgPlugin({
        mode: 'html',
        include: ['**/*.norg'],
        arboriumConfig: { theme: 'Tokyo Night' },
      }),
    ],
  },
});
