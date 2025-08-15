/* ***********************************************************
# Nom ........ : RegistrerFrom.tsx
# Description : Gestion des formulaires d'inscription et 
#               connexion avec interaction avec le backend
# Auteur ..... : Semani Fateh
# Version .... : V0.1 du 15/08/2025
# Licence .... : Réalisé dans le cadre du cours
#                Réalisation de programme
# Langage .... : TypeScript (React / Next.js)
*********************************************************** */
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { login } from '../lib/auth';
// URL du backend, soit depuis les variables d'environnement, soit localhost
const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

/**
 * Fonction pour enregistrer un nouvel utilisateur auprès du backend
 * @param data - Les informations de l'utilisateur à enregistrer
 * @returns Un objet avec success et data ou message d'erreur
 */


async function registerUser(data: {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  address: string;
  role: 'client' | 'doctor';
  date_of_birth: string;
  nss?: string;
}) {
  try {
    const response = await fetch(`${BACKEND_URL}/users/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),  // Envoi des données utilisateur en JSON
    });
     // Si le backend renvoie une erreur
    if (!response.ok) {
      const errorData = await response.json();
      return { success: false, message: errorData.detail || 'Erreur inconnue' };
    }
// Inscription réussie
    return { success: true, data: await response.json() };
  } catch (error: any) {
    // Gestion des erreurs réseau ou autres exceptions
    return { success: false, message: error.message || 'Erreur réseau' };
  }
}
/**
 * Composant React du formulaire d'inscription
 */
export default function RegisterForm() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [address, setAddress] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [nss, setSsn] = useState('');
  const [role, setRole] = useState<'client' | 'doctor'>('client');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation des champs
    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas !');
      return;
    }

    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    if (!dateOfBirth) {
      setError('La date de naissance est obligatoire');
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      // Création du compte
      const registrationResult = await registerUser({
        first_name: firstName,
        last_name: lastName,
        email,
        password,
        address,
        role,
        date_of_birth: dateOfBirth,
        nss: nss || undefined
      });

      if (!registrationResult.success) {
        throw new Error(registrationResult.message);
      }

      // Connexion automatique après inscription
      await login(email, password);
      
      alert('Inscription réussie ! Vous êtes maintenant connecté.');
      router.push(role === 'client' ? '/patient' : '/medecin');
      
    } catch (err: any) {
      setError(err.message || 'Erreur lors de l\'inscription');
    } finally {
      setIsLoading(false);
    }
  };
// JSX du formulaire d'inscription
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full max-w-xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-4xl font-bold text-center text-[#0d6b88] mb-4">Créer un compte</h2>
      
      <select
        className="border-2 border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-xl"
        value={role}
        onChange={(e) => setRole(e.target.value as 'client' | 'doctor')}
        required
      >
        <option value="client">Patient</option>
        <option value="doctor">Médecin</option>
      </select>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-gray-700 text-lg mb-2">
            Prénom *
          </label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
            className="border-2 border-gray-300 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 text-xl"
          />
        </div>
        
        <div>
          <label className="block text-gray-700 text-lg mb-2">
            Nom *
          </label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
            className="border-2 border-gray-300 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 text-xl"
          />
        </div>
      </div>

      <div>
        <label className="block text-gray-700 text-lg mb-2">
          Adresse email *
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="border-2 border-gray-300 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 text-xl"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-gray-700 text-lg mb-2">
            Mot de passe *
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="border-2 border-gray-300 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 text-xl"
          />
        </div>
        
        <div>
          <label className="block text-gray-700 text-lg mb-2">
            Confirmer le mot de passe *
          </label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            minLength={6}
            className="border-2 border-gray-300 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 text-xl"
          />
        </div>
      </div>

      <div>
        <label className="block text-gray-700 text-lg mb-2">
          Adresse complète *
        </label>
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
          className="border-2 border-gray-300 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 text-xl"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-gray-700 text-lg mb-2">
            Date de naissance *
          </label>
          <input
            type="date"
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            required
            className="border-2 border-gray-300 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 text-xl"
          />
        </div>
        
        <div>
          <label className="block text-gray-700 text-lg mb-2">
            Numéro de sécurité sociale
          </label>
          <input
            type="text"
            placeholder="Optionnel"
            value={nss}
            onChange={(e) => setSsn(e.target.value)}
            maxLength={15}
            className="border-2 border-gray-300 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 text-xl"
          />
        </div>
      </div>

      {error && (
        <div className="text-red-600 text-lg p-3 bg-red-100 rounded-lg mt-2">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className={`bg-[#0d6b88] text-white font-bold py-3 rounded-lg hover:bg-[#65a2b4] transition text-xl mt-4 ${
          isLoading ? 'opacity-70 cursor-not-allowed' : ''
        }`}
      >
        {isLoading ? 'Inscription en cours...' : 'Créer mon compte'}
      </button>
      
      <div className="text-center mt-4">
        <p className="text-gray-600 text-lg">
          Déjà un compte?{' '}
          <a 
            href="/login" 
            className="text-[#0d6b88] hover:underline font-medium"
          >
            Se connecter
          </a>
        </p>
      </div>
    </form>
  );
}
