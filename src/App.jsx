/**
 * Composant principal de l'application
 * Ce composant sert de point d'entree pour toute l'interface utilisateur
 */

import Login from './components/Login'
import './App.css'

/**
 * Composant App
 * Actuellement, affiche uniquement le composant de connexion
 *
 * @returns {JSX.Element} Le composant de connexion
 */
function App() {
  return (
    <Login />
  )
}

export default App
