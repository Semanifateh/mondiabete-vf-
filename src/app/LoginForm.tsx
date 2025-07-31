'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

// Fonction simulée pour créer un token
import { fakeLogin } from './fakeAuth';



export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'patient' | 'medecin' | ''>('');
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!role) {
      alert('Veuillez choisir un profil.');
      return;
    }

    setLoading(true);

    try {
      const { token } = await fakeLogin(email, password, role);

      localStorage.setItem('token', token);
      localStorage.setItem('role', role);

      // Redirection vers la bonne interface
      if (role === 'patient') {
        router.push('/patient');
      } else if (role === 'medecin') {
        router.push('/medecin');
      }
    } catch (err) {
      alert('Erreur de connexion simulée.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
      <select
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
        value={role}
        onChange={(e) => setRole(e.target.value as 'patient' | 'medecin')}
        required
      >
        <option value="">-- Choisir un profil --</option>
        <option value="patient">Patient</option>
        <option value="medecin">Médecin</option>
      </select>

      <input
        type="email"
        placeholder="Adresse email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
        required
      />

      <input
        type="password"
        placeholder="Mot de passe"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
        required
      />

      <button
        type="submit"
        disabled={loading}
        className="bg-[#0d6b88] text-white font-bold py-4 rounded-lg hover:bg-[#65a2b4] transition text-2xl"
      >
        {loading ? 'Connexion...' : 'Se connecter'}
      </button>
    </form>
  );
}

