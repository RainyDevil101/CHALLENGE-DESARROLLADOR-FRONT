// https://nuxt.com/docs/api/configuration/nuxt-config
import { defineNuxtConfig } from 'nuxt/config'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  alias: {
    '~': '.',
    '@': '.',
  },
  css: ['~/app/app.vue'],
  vite: {
    plugins: [tsconfigPaths()]
  },
  build: {
    transpile: ['vuex']
  },
  plugins: ['~/plugins/vuex.ts']
})
