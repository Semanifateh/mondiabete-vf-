/* ***********************************************************
# Nom ........ : page.tsx
# Description : Page React affichant et filtrant la liste 
#               des patients d'un médecin, avec recherche,
#               statistiques et navigation vers la fiche patient.
# Auteur ..... : Semani Fateh
# Version .... : V0.1 du 15/08/2025
# Licence .... : Réalisé dans le cadre du projet "MonDiabète"
#                (cours Réalisation de programme)
# Langage .... : TypeScript (React / Next.js)
*********************************************************** */

'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Users, Search, Frown } from 'lucide-react';
import { fetchMyPatients, Patient } from '../../../lib/api';


// composant principal
export default function ListePatients() {
  const [patients, setPatients] = useState<Patient[]>([]);  // état contenant tous les patients
  const [searchTerm, setSearchTerm] = useState('');   // état pour le terme de recherch
  const [loading, setLoading] = useState(true);    // état de chargement
  const [error, setError] = useState<string | null>(null);  // état pour les erreurs éventuelles

// useEffect : se déclenche au montage du composant
  useEffect(() => {
    const loadPatients = async () => {
      try {
        console.debug('Fetching patients...');
        const data = await fetchMyPatients(); // récupération des patients via l'API
        console.debug('Patients received:', data);
        setPatients(data);
        setError(null);
      } catch (err: any) {
        console.error('Erreur chargement patients:', err);
        setError(err?.message ?? 'Erreur de chargement des patients');
      } finally {
        setLoading(false);
      }
    };

    loadPatients();
  }, []);

  // Filtrer les patients
  const filteredPatients = patients.filter((patient) => {
    const searchLower = searchTerm.toLowerCase().trim();
    if (!searchLower) return true;   // si champ vide → on garde tout
    return (
      (patient.last_name?.toLowerCase().includes(searchLower) ?? false) ||
      (patient.first_name?.toLowerCase().includes(searchLower) ?? false) ||
      (patient.id?.toString().includes(searchLower) ?? false) ||
      (patient.nss?.toLowerCase().includes(searchLower) ?? false)
    );
  });
 
 // fonction utilitaire pour formater une date au format français
  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'N/A';
      return date.toLocaleDateString('fr-FR');
    } catch {
      return 'N/A';
    }
  };
// affichage d'un écran de chargement
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-teal-50">
        <p className="text-xl text-teal-700 animate-pulse">Chargement des patients...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex items-center">
            <div className="bg-teal-600 p-3 rounded-lg mr-4">
              <Users className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-teal-800">Liste des Patients</h1>
          </div>

          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Rechercher un patient..."
              className="w-full py-3 px-4 pl-12 rounded-lg border border-gray-300 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="h-6 w-6 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-center">
            <Frown className="h-5 w-5 mr-2" />
            {error}
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl shadow-md border border-teal-100">
            <div className="text-sm text-gray-500">Total Patients</div>
            <div className="text-2xl font-bold text-teal-700">{patients.length}</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md border border-teal-100">
            <div className="text-sm text-gray-500">Patients filtrés</div>
            <div className="text-2xl font-bold text-teal-700">{filteredPatients.length}</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-teal-600 text-white">
              <tr>
                <th className="py-4 px-6 text-left text-sm font-medium">ID</th>
                <th className="py-4 px-6 text-left text-sm font-medium">Nom</th>
                <th className="py-4 px-6 text-left text-sm font-medium">Prénom</th>
                <th className="py-4 px-6 text-left text-sm font-medium">Naissance</th>
                <th className="py-4 px-6 text-left text-sm font-medium">NSS</th>
                <th className="py-4 px-6 text-sm font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPatients.map((patient, index) => (
                <tr
                  key={`${patient.id}-${index}`}
                  className={`hover:bg-teal-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                >
                  <td className="py-4 px-6 whitespace-nowrap">
                    <div className="bg-teal-100 text-teal-800 rounded-full w-8 h-8 flex items-center justify-center mx-auto">
                      {patient.id}
                    </div>
                  </td>
                  <td className="py-4 px-6 font-medium">{patient.last_name ?? 'N/A'}</td>
                  <td className="py-4 px-6">{patient.first_name ?? 'N/A'}</td>
                  <td className="py-4 px-6">{formatDate(patient.date_de_naissance)}</td>
                  <td className="py-4 px-6 font-mono">{patient.nss ?? 'N/A'}</td>
                  <td className="py-4 px-6 text-right">
                    <Link
                      href={`/medecin/patients/${patient.id}`}
                      className="inline-block text-sm bg-teal-500 hover:bg-teal-600 text-white py-2 px-4 rounded-lg transition-colors"
                    >
                      Voir
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredPatients.length === 0 && !error && (
            <div className="text-center py-12">
              <Frown className="h-16 w-16 mx-auto text-gray-400" />
              <h3 className="text-xl font-medium text-gray-700 mt-4">Aucun patient trouvé</h3>
              <p className="text-gray-500 mt-2">Essayez de modifier votre recherche</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

