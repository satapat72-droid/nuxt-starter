const ENV_CONFIG = {
  local: {
    serviceApiBase: 'https://uat-web-register.example.com/api',
  },
  uat: {
    serviceApiBase: 'https://uat-web-register.example.com/api',
  },
  prd: {
    serviceApiBase: 'https://web-register.example.com/api',
  },
}
const envConfig = ENV_CONFIG[process.env.APP_ENV] ?? ENV_CONFIG.local

export default defineNuxtConfig({
  modules: [
    '@nuxt/ui',
  ],
  devtools: { enabled: true },

  icon: {
    clientBundle: {
      scan: true,
      sizeLimitKb: 256,
    },
  },

  fonts: {
    families: [{ name: 'Prompt', provider: 'none' }],
  },

  app: {
    head: {
      title: 'Web Register',
      htmlAttrs: { lang: 'th' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/prompt/prompt-700-thai.woff2', crossorigin: '' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/prompt/prompt-700-latin.woff2', crossorigin: '' },
      ],
    },
  },

  css: ['~/assets/css/main.css'],

  components: [{ path: '~/components', pathPrefix: false }],

  routeRules: {
    '/fonts/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
  },

  runtimeConfig: {
    public: {
      serviceApiBase: envConfig.serviceApiBase,
    },
  },
  compatibilityDate: '2025-07-15',
})
