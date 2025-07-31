'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { fakeRegister } from './fakeAuth';

export default function RegisterForm() {
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [confirmer, setConfirmer] = useState('');
  const [adresse, setAdresse] = useState('');
  const [mobile, setMobile] = useState('');
  const [erreur, setErreur] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (motDePasse !== confirmer) {
      setErreur('Les mots de passe ne correspondent pas !');
      return;
    }

    const result = await fakeRegister({
      nom,
      prenom,
      email,
      password: motDePasse,
      adresse,
      mobile,
    });

    if (result.success) {
      alert('Inscription réussie !');
      router.push('/');
    } else {
      setErreur(result.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
      <input
        type="text"
        placeholder="Nom *"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        required
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
      />

      <input
        type="text"
        placeholder="Prénom *"
        value={prenom}
        onChange={(e) => setPrenom(e.target.value)}
        required
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
      />

      <input
        type="email"
        placeholder="Adresse email *"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
      />

      <input
        type="password"
        placeholder="Mot de passe *"
        value={motDePasse}
        onChange={(e) => setMotDePasse(e.target.value)}
        required
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
      />

      <input
        type="password"
        placeholder="Confirmer le mot de passe *"
        value={confirmer}
        onChange={(e) => setConfirmer(e.target.value)}
        required
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
      />

      <input
        type="text"
        placeholder="Adresse"
        value={adresse}
        onChange={(e) => setAdresse(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
      />

      <input
        type="tel"
        placeholder="Numéro de mobile"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
      />

      {erreur && <p className="text-red-600 text-lg">{erreur}</p>}

      <button
        type="submit"
        className="bg-green-600 text-white font-bold py-4 rounded-lg hover:bg-green-700 transition"
      >
        S'inscrire
      </button>
    </form>
  );
}
