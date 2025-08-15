'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { fetchCurrentUser, User } from '@/lib/api';

export default function Profil() {
  const [photo, setPhoto] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Charger les données utilisateur
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const userData = await fetchCurrentUser();
        setUser(userData);
      } catch (err) {
        setError('Erreur lors du chargement des données');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, []);

  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPhoto(imageUrl);
    }
  };

  const handlePhotoRemove = () => {
    setPhoto(null);
  };

  if (loading) {
    return <div className="p-6 text-center">Chargement...</div>;
  }

  if (error || !user) {
    return <div className="p-6 text-center text-red-500">{error || 'Utilisateur non trouvé'}</div>;
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <div className="flex flex-col items-center space-y-4">
        {/* Section photo - inchangée */}
        <div className="relative w-32 h-32">
          {photo ? (
            <Image
              src={photo}
              alt="Photo de profil"
              className="rounded-full object-cover"
              fill
            />
          ) : (
            <div className="w-32 h-32 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 text-sm">
              Pas de photo
            </div>
          )}
        </div>

        {/* Boutons de gestion de photo - inchangés */}
        <div className="space-x-2">
          <label className="bg-[#0d6b88] text-white font-bold px-8 py-3 rounded-full shadow hover:bg-[#65a2b4] transition">
            Modifier
            <input type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
          </label>
          {photo && (
            <button
              onClick={handlePhotoRemove}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Supprimer
            </button>
          )}
        </div>

        {/* Nom affiché depuis l'API */}
        <h2 className="text-xl font-semibold text-center text-black">
          {user.first_name} {user.last_name}
        </h2>
      </div>
    </div>
  );
}
