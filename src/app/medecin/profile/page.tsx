/* ***********************************************************
# Nom ........ : page.tsx
# Description : Gestion de l'authentification et profil utilisateur
# Auteur ..... : Semani Fateh
# Version .... : V0.2 du 15/08/2025
# Licence .... : Réalisé dans le cadre du cours
#                Réalisation de programme
*********************************************************** */


'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Pencil,
  Mail,
  MapPin,
  Info,
  FlaskConical,
  GraduationCap
} from 'lucide-react';
import { useRouter } from 'next/navigation';
// Définition d'une interface pour les diplômes
interface Degree {
  year: string;
  title: string;
  institution: string;
}
// Définition de l'interface pour les données utilisateur
interface UserData {
  id?: number;
  first_name?: string;
  last_name?: string;
  email?: string;
  address?: string | null;
  bio?: string;
  role?: string;
}
// URL de l'API, prise depuis les variables d'environnement
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
// États du composant
export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Données codées en dur
  const bioText =
    "Spécialiste en diabétologie-endocrinologie avec plus de 10 ans d'expérience. Passionné par les innovations médicales et les soins personnalisés pour chaque patient.";

  const specialties = [
    'Diabétologie',
    'Endocrinologie',
    'Éducation thérapeutique',
    'Nutrition'
  ];

  const degrees: Degree[] = [
    { year: "2012", title: "Spécialisation en Diabétologie", institution: "Hôpital Bichat" },
    { year: "2015", title: "Doctorat en Médecine", institution: "Université de Paris" },
    { year: "2018", title: "Certification en Éducation Thérapeutique du Diabète", institution: "Société Francophone du Diabète" }
  ];
// Hook useEffect pour initialiser le mode sombre et récupérer le profil utilisateur
  useEffect(() => {
  // Vérifie la préférence système pour le dark mode
    const isSystemDark = typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const saved = localStorage.getItem('darkMode');
    setDarkMode(saved === 'true' || (!saved && isSystemDark));
    fetchUserProfile();
  }, []);
 // Synchronisation du mode sombre avec le DOM et le localStorage
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('darkMode', darkMode.toString());
  }, [darkMode]);
  // Fonction pour récupérer les informations du profil utilisateur depuis l'API
  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem('access_token');// Récupération du token JWT
      if (!token) {
        router.push('/login');
        return;
      }
      // Requête GET vers l'API pour récupérer le profil
      const res = await fetch(`${API_URL}/users/me`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!res.ok) {
        if (res.status === 401) {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          localStorage.removeItem('user');
          router.push('/login');
          return;
        }
        throw new Error('Échec de la récupération des données utilisateur');
      }

      const user = await res.json();

      // Normalisation des données pour correspondre au backend
      const normalized: UserData = {
        id: user.id,
        first_name: user.first_name || "",
        last_name: user.last_name || "",
        email: user.email,
        address: user.address || null,
        role: user.role
      };

      setUserData(normalized);
      localStorage.setItem('user', JSON.stringify(normalized));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de connexion au serveur');
      console.error('Profile fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setUserData(prev => prev ? { ...prev, [name]: value } : prev);
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!userData) return;

    try {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem('access_token');
      if (!token) {
        router.push('/login');
        return;
      }

      // Préparation des données pour la mise à jour
      const body = {
        first_name: userData.first_name,
        last_name: userData.last_name,
        email: userData.email,
        address: userData.address || null
      };

      const res = await fetch(`${API_URL}/users/me`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      });

      if (!res.ok) {
        if (res.status === 401) {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          localStorage.removeItem('user');
          router.push('/login');
          return;
        }
        const text = await res.text().catch(() => null);
        throw new Error(text || 'Échec de la mise à jour des données');
      }

      await fetchUserProfile();
      setIsEditing(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la mise à jour');
      console.error('Profile update error:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleDark = () => setDarkMode(!darkMode);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-700 dark:text-gray-300">Chargement du profil...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-100 p-6 rounded-lg max-w-md mx-auto">
          <h2 className="text-xl font-bold mb-2">Erreur</h2>
          <p className="mb-4">{error}</p>
          <button onClick={fetchUserProfile} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Réessayer</button>
        </div>
      </div>
    );
  }

  const displayName = userData?.first_name && userData?.last_name 
    ? `${userData.first_name} ${userData.last_name}` 
    : 'Utilisateur';

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'}`}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Mon Profil</h1>
          <div className="flex items-center gap-4">
            <button onClick={toggleDark} className="p-2 rounded-full bg-gray-200 dark:bg-gray-700">{darkMode ? '🌞' : '🌙'}</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Carte profil */}
          <div className={`rounded-2xl shadow-xl overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="relative h-40 bg-gradient-to-r from-blue-400 to-indigo-600"></div>

            <div className="px-6 pb-8 -mt-16">
              <div className="flex justify-center">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden shadow-lg">
                    <Image 
                      src="/profile-avatar.jpg" 
                      alt="Photo de profil" 
                      width={128} 
                      height={128} 
                      className="object-cover w-full h-full" 
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 text-center">
                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-left text-sm text-gray-500 mb-1">Prénom</label>
                      <input
                        type="text"
                        name="first_name"
                        value={userData?.first_name || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Prénom"
                      />
                    </div>
                    <div>
                      <label className="block text-left text-sm text-gray-500 mb-1">Nom</label>
                      <input
                        type="text"
                        name="last_name"
                        value={userData?.last_name || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Nom"
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold">{displayName}</h2>
                    <p className="text-lg text-gray-500">{userData?.role === 'doctor' ? 'Médecin' : 'Patient'}</p>
                  </>
                )}
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center">
                  <Mail className={`h-6 w-6 mr-3 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                  {isEditing ? (
                    <input
                      type="email"
                      name="email"
                      value={userData?.email || ''}
                      onChange={handleInputChange}
                      className="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Adresse email"
                    />
                  ) : (
                    <span>{userData?.email ?? 'Non renseigné'}</span>
                  )}
                </div>

                <div className="flex items-center">
                  <MapPin className={`h-6 w-6 mr-3 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                  {isEditing ? (
                    <input
                      type="text"
                      name="address"
                      value={userData?.address || ''}
                      onChange={handleInputChange}
                      className="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Adresse complète"
                    />
                  ) : (
                    <span>{userData?.address || 'Adresse non renseignée'}</span>
                  )}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-center gap-4">
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium flex items-center gap-2"
                  >
                    <Pencil className="h-4 w-4" /> Modifier
                  </button>
                ) : (
                  <>
                    <button
                      onClick={handleSubmit}
                      disabled={loading}
                      className={`px-5 py-2 rounded-lg bg-gradient-to-r from-green-500 to-teal-600 text-white font-medium ${
                        loading ? 'opacity-70 cursor-not-allowed' : ''
                      }`}
                    >
                      {loading ? 'Enregistrement...' : 'Enregistrer'}
                    </button>
                    <button
                      onClick={() => { setIsEditing(false); fetchUserProfile(); }}
                      className="px-5 py-2 rounded-lg border border-gray-300 text-gray-700 dark:text-gray-300"
                    >
                      Annuler
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Colonne droite : bio, spécialités, diplômes */}
          <div className="lg:col-span-2 space-y-8">
            <div className={`rounded-2xl shadow-xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">À propos</h3>
                <div className={`h-1 flex-1 mx-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}></div>
                <Info className="h-6 w-6 text-gray-500" />
              </div>

              <p className={`leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                {bioText}
              </p>
            </div>

            <div className={`rounded-2xl shadow-xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Spécialités médicales</h3>
                <div className={`h-1 flex-1 mx-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}></div>
                <FlaskConical className="h-6 w-6 text-gray-500" />
              </div>

              <div className="flex flex-wrap gap-2">
                {specialties.map((s, idx) => (
                  <span 
                    key={idx} 
                    className={`px-3 py-1 rounded-full text-sm ${
                      darkMode ? 'bg-blue-900 text-blue-100' : 'bg-blue-50 text-blue-700'
                    }`}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className={`rounded-2xl shadow-xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Diplômes & Certifications</h3>
                <div className={`h-1 flex-1 mx-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}></div>
                <GraduationCap className="h-6 w-6 text-gray-500" />
              </div>

              <ul className="space-y-3">
                {degrees.map((degree, idx) => (
                  <li key={idx} className="border-l-4 border-blue-500 pl-4">
                    <p className="font-semibold">{degree.title} - <span className="italic">{degree.institution}</span></p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{degree.year}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
