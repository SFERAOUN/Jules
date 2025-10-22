/**
 * Configuration de Vite
 * Vite est un outil de build rapide pour les applications web modernes
 */

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Configuration principale de Vite
 * - Plugin React: Active le support de React avec Fast Refresh
 * - Documentation: https://vite.dev/config/
 */
export default defineConfig({
  plugins: [react()], // Plugin pour le support de React et JSX
})
