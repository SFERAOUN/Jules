/**
 * Configuration ESLint
 * ESLint est un outil d'analyse statique pour identifier et corriger les problemes dans le code JavaScript
 */

import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

/**
 * Configuration ESLint pour le projet React
 * - Ignore le dossier dist (build)
 * - Configure les regles pour les fichiers JS et JSX
 * - Active les plugins React Hooks et React Refresh
 */
export default defineConfig([
  // Ignore le dossier de build
  globalIgnores(['dist']),
  {
    // S'applique a tous les fichiers JavaScript et JSX
    files: ['**/*.{js,jsx}'],
    // Extensions de configuration recommandees
    extends: [
      js.configs.recommended, // Regles JavaScript de base
      reactHooks.configs['recommended-latest'], // Regles pour les hooks React
      reactRefresh.configs.vite, // Configuration pour le Fast Refresh avec Vite
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser, // Variables globales du navigateur (window, document, etc.)
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true }, // Active le support JSX
        sourceType: 'module', // Utilise les modules ES6
      },
    },
    rules: {
      // Regle personnalisee: ignore les variables non utilisees qui commencent par une majuscule ou underscore
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
    },
  },
])
