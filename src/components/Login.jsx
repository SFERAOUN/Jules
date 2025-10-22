/**
 * Composant de connexion utilisateur
 * Affiche un formulaire permettant aux utilisateurs de se connecter avec email et mot de passe
 */

import { useState } from 'react';
import './Login.css';

/**
 * Composant Login
 * Gere l'authentification des utilisateurs via un formulaire de connexion
 *
 * @returns {JSX.Element} Le formulaire de connexion
 */
function Login() {
  /**
   * État local pour stocker les donnees du formulaire
   * @type {Object} formData - Contient l'email et le mot de passe
   */
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  /**
   * Gestionnaire de changement des champs du formulaire
   * Met a jour l'etat formData lorsque l'utilisateur saisit du texte
   *
   * @param {Event} e - L'evenement de changement du champ
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  /**
   * Gestionnaire de soumission du formulaire
   * Traite la tentative de connexion (actuellement un simple log et alert)
   *
   * @param {Event} e - L'evenement de soumission du formulaire
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login submitted:', formData);
    // Add your authentication logic here
    alert(`Login attempt with email: ${formData.email}`);
  };

  return (
    <div className="login-container">
      {/* Carte principale contenant le formulaire de connexion */}
      <div className="login-card">
        {/* En-tête du formulaire */}
        <h1 className="login-title">Connexion</h1>
        <p className="login-subtitle">Bienvenue! Connectez-vous à votre compte</p>

        {/* Formulaire de connexion */}
        <form onSubmit={handleSubmit} className="login-form">
          {/* Champ email */}
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Entrez votre email"
              required
            />
          </div>

          {/* Champ mot de passe */}
          <div className="form-group">
            <label htmlFor="password">Mot de passe</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Entrez votre mot de passe"
              required
            />
          </div>

          {/* Options du formulaire: Se souvenir et mot de passe oublie */}
          <div className="form-options">
            <label className="checkbox-label">
              <input type="checkbox" />
              <span>Se souvenir de moi</span>
            </label>
            <a href="#" className="forgot-password">Mot de passe oublié?</a>
          </div>

          {/* Bouton de soumission */}
          <button type="submit" className="login-button">
            Se connecter
          </button>
        </form>

        {/* Pied de page avec lien d'inscription */}
        <div className="login-footer">
          <p>Vous n'avez pas de compte? <a href="#">S'inscrire</a></p>
        </div>
      </div>
    </div>
  );
}

export default Login;
