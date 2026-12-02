import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Strips non-visitor internal metadata (e.g., verification_status, theme, counts)
 * from the bundled sacred_quotes.json at build time without modifying the source file.
 */
function stripInternalQuoteMetadataPlugin(): Plugin {
  let isBuild = false;

  return {
    name: 'strip-internal-quote-metadata',
    enforce: 'pre',
    configResolved(config) {
      isBuild = config.command === 'build';
    },
    transform(code, id) {
      if (!isBuild) {
        return null;
      }

      const cleanId = id.split('?')[0].replace(/\\/g, '/');
      if (!cleanId.endsWith('/src/data/sacred_quotes.json')) {
        return null;
      }

      const parsed = JSON.parse(code) as {
        religions?: Array<{
          id?: unknown;
          name?: unknown;
          quotes?: Array<{
            id?: unknown;
            text?: unknown;
            book?: unknown;
            reference?: unknown;
            translation?: unknown;
            source_url?: unknown;
          }>;
        }>;
      };

      const minimalReligions = Array.isArray(parsed.religions)
        ? parsed.religions.map((religion) => ({
            id: religion.id,
            name: religion.name,
            quotes: Array.isArray(religion.quotes)
              ? religion.quotes.map((quote) => ({
                  id: quote.id,
                  text: quote.text,
                  book: quote.book,
                  reference: quote.reference,
                  ...(quote.translation ? { translation: quote.translation } : {}),
                  ...(quote.source_url ? { source_url: quote.source_url } : {}),
                }))
              : [],
          }))
        : [];

      return {
        code: JSON.stringify({ religions: minimalReligions }),
        map: null,
      };
    },
  };
}

export default defineConfig({
  plugins: [stripInternalQuoteMetadataPlugin(), react(), tailwindcss()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: true,
    cssMinify: true,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/,
            },
          ],
        },
      },
    },
  },
});
