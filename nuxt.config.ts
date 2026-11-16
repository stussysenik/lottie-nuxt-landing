// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  app: {
    head: {
      title: 'lottie-mcp — Lottie animations for AI agents',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Production-ready Lottie animations for AI agents. Describe what you want — get back a .json that drops straight into lottie-web, lottie-ios, lottie-android.',
        },
      ],
    },
  },

  css: ['~/assets/main.css'],

  typescript: {
    strict: true,
  },
})
