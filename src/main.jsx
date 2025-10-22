/**
 * Point d'entree principal de l'application React
 * Ce fichier initialise et monte l'application dans le DOM
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

/**
 * Creation de la racine React et rendu de l'application
 * - StrictMode active des verifications supplementaires en developpement
 * - L'application est montee sur l'element HTML avec l'id "root"
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
