import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  srcDir: 'app',
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  app: {
    baseURL: '/blog-fieldnotes',
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Fieldnotes — Ideas for thoughtful work',
      meta: [
        { name: 'description', content: 'Ideas, notes, and practical perspectives on technology, creativity, and building useful things.' },
        { name: 'theme-color', content: '#f6f5f1' },
      ],
    },
  },
  ssr: true,
})
