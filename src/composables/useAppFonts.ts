import { useHead } from '@unhead/vue'

/**
 * Instrument Sans (base UI font, `--font-ui`) + Instrument Serif (display)
 * — see `src/style.css`. Loaded by routes that use the shared application
 * typography, including Home, Projects, and Editor.
 */
export function useAppFonts() {
  useHead({
    link: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap',
      },
    ],
  })
}
