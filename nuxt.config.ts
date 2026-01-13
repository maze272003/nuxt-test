// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // Updated to the current date to ensure compatibility with Nuxt 4 features
  compatibilityDate: '2026-01-13',
  
  devtools: { enabled: true },

  // 1. Added the TresJS module for your 3D UI design
  modules: ['@tresjs/nuxt'],

  // 2. Nitro configuration: Crucial for Coolify/Docker environments
  nitro: {
    // Ensures the app listens on all network interfaces inside the container
    host: '0.0.0.0',
    port: 3000
  }
})