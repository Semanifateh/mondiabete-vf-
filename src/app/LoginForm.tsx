/* ***********************************************************
# Nom ........ : LoginForm.tsx
# Description : Composant de formulaire de connexion pour l'application MonDiabète
#               Gère le login côté frontend, la sauvegarde des tokens JWT
#               et la redirection selon le rôle de l'utilisateur (client/doctor)
# Auteur ..... : Semani Fateh
# Version .... : V0.1 du 15/08/2025
# Licence .... : Réalisé dans le cadre du cours
#                Réalisation de programme
# Langage .... : TypeScript (Next.js / Frontend)
*********************************************************** */


'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { login } from '../lib/auth';  // Fonction utilitaire pour appeler l'API login

export default function LoginForm() {
// États locaux pour le formulaire
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const router = useRouter();
// Fonction appelée lors de la soumission du formulaire
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Appel à l'API de login
      const authResponse = await login(email, password);
      
      // Vérification de la structure de la réponse
      if (!authResponse?.token || !authResponse?.user) {
        throw new Error('Réponse du serveur invalide');
      }

      // Extraction des tokens
      const { access_token, refresh_token } = authResponse.token;
      
      if (!access_token || !refresh_token) {
        throw new Error('Tokens manquants dans la réponse');
      }

      // Sauvegarde des tokens
      localStorage.setItem('access_token', access_token);
      localStorage.setItem('refresh_token', refresh_token);
      
      // Sauvegarde des informations utilisateur
      localStorage.setItem('user', JSON.stringify(authResponse.user));
      localStorage.setItem('role', authResponse.user.role);

      // Redirection selon le rôle
      if (authResponse.user.role === 'client') {
        router.push('/patient');
      } else if (authResponse.user.role === 'doctor') {
        router.push('/medecin');
      } else {
        router.push('/');
      }

    } catch (err: any) {
      // Gestion des erreurs spécifiques
      if (err.message.includes('401')) {
        setError('Email ou mot de passe incorrect');
      } else {
        setError(err.message || 'Une erreur est survenue lors de la connexion');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
      <div>
        <label className="block text-gray-700 text-lg mb-2">
          Adresse email *
        </label>
        <input
          type="email"
          placeholder="votre@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border-2 border-gray-300 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 text-xl"
          required
        />
      </div>

      <div>
        <label className="block text-gray-700 text-lg mb-2">
          Mot de passe *
        </label>
        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border-2 border-gray-300 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 text-xl"
          required
        />
      </div>

      {error && (
        <div className="text-red-600 text-lg p-3 bg-red-100 rounded-lg">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className={`bg-[#0d6b88] text-white font-bold py-3 rounded-lg hover:bg-[#65a2b4] transition text-xl ${
          loading ? 'opacity-70 cursor-not-allowed' : ''
        }`}
      >
        {loading ? 'Connexion en cours...' : 'Se connecter'}
      </button>

      <div className="text-center mt-4">
        <p className="text-gray-600">
          Pas encore de compte?{' '}
          <a 
            href="/register" 
            className="text-[#0d6b88] hover:underline font-medium"
          >
            Créer un compte
          </a>
        </p>
      </div>
    </form>
  );
}
