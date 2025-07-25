"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Users,
  Search,
  Frown,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

function creerPatient(code: number, nom: string, prenom: string, naissance: string, NSS: string) {
  return {
    code: `P${code.toString().padStart(3, "0")}`,
    nom,
    prenom,
    naissance,
    NSS,
  };
}

const patients = [
  creerPatient(1, "Dupont", "Jean", "1980-04-12", "123584554"),
  creerPatient(2, "Zahir", "Fatima", "1975-09-23", "6464231651"),
  creerPatient(3, "Leclerc", "Marc", "1990-02-05", "516161616"),
  creerPatient(4, "Martin", "Sophie", "1985-07-19", "516161617"),
  creerPatient(5, "Bernard", "Thomas", "1978-11-03", "516161618"),
  creerPatient(6, "Petit", "Camille", "1995-01-28", "516161619"),
  creerPatient(7, "Robert", "Émilie", "1982-06-15", "516161620"),
  creerPatient(8, "Richard", "Antoine", "1970-12-22", "516161621"),
  creerPatient(9, "Durand", "Marie", "1988-03-07", "516161622"),
  creerPatient(10, "Dubois", "Pierre", "1992-09-14", "516161623"),
  creerPatient(11, "Moreau", "Lucie", "1973-04-30", "516161624"),
  creerPatient(12, "Laurent", "Nicolas", "1987-08-11", "516161625"),
  creerPatient(13, "Simon", "Isabelle", "1991-05-25", "516161626"),
  creerPatient(14, "Michel", "Paul", "1976-10-09", "516161627"),
  creerPatient(15, "Lefevre", "Julie", "1984-02-18", "516161628"),
];

export default function ListePatients() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: "code", direction: "asc" });

  // Filtrer et trier les patients
  const filteredPatients = patients
    .filter(patient => 
      patient.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.NSS.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortConfig.key) {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === "asc" ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === "asc" ? 1 : -1;
        }
      }
      return 0;
    });

  const requestSort = (key: string) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const getSortIndicator = (key: string) => {
    if (sortConfig.key !== key) return null;
    return sortConfig.direction === "asc" ? "↑" : "↓";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header avec titre et barre de recherche */}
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

        {/* Statistiques rapides */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl shadow-md border border-teal-100">
            <div className="text-sm text-gray-500">Total Patients</div>
            <div className="text-2xl font-bold text-teal-700">{patients.length}</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md border border-teal-100">
            <div className="text-sm text-gray-500">Patients filtrés</div>
            <div className="text-2xl font-bold text-teal-700">{filteredPatients.length}</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md border border-teal-100">
            <div className="text-sm text-gray-500">Nouveaux (mois)</div>
            <div className="text-2xl font-bold text-teal-700">3</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md border border-teal-100">
            <div className="text-sm text-gray-500">Prochains RDV</div>
            <div className="text-2xl font-bold text-teal-700">5</div>
          </div>
        </div>

        {/* Tableau des patients */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-teal-600 text-white">
              <tr>
                <th 
                  className="py-4 px-6 text-left text-sm font-medium cursor-pointer hover:bg-teal-700 transition-colors"
                  onClick={() => requestSort("code")}
                >
                  <div className="flex items-center">
                    Code {getSortIndicator("code")}
                  </div>
                </th>
                <th 
                  className="py-4 px-6 text-left text-sm font-medium cursor-pointer hover:bg-teal-700 transition-colors"
                  onClick={() => requestSort("nom")}
                >
                  <div className="flex items-center">
                    Nom {getSortIndicator("nom")}
                  </div>
                </th>
                <th 
                  className="py-4 px-6 text-left text-sm font-medium cursor-pointer hover:bg-teal-700 transition-colors"
                  onClick={() => requestSort("prenom")}
                >
                  <div className="flex items-center">
                    Prénom {getSortIndicator("prenom")}
                  </div>
                </th>
                <th 
                  className="py-4 px-6 text-left text-sm font-medium cursor-pointer hover:bg-teal-700 transition-colors"
                  onClick={() => requestSort("naissance")}
                >
                  <div className="flex items-center">
                    Naissance {getSortIndicator("naissance")}
                  </div>
                </th>
                <th 
                  className="py-4 px-6 text-left text-sm font-medium cursor-pointer hover:bg-teal-700 transition-colors"
                  onClick={() => requestSort("NSS")}
                >
                  <div className="flex items-center">
                    NSS {getSortIndicator("NSS")}
                  </div>
                </th>
                <th className="py-4 px-6 text-sm font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPatients.map((patient, index) => (
                <tr 
                  key={patient.code + patient.NSS + index}
                  className={`hover:bg-teal-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                >
                  <td className="py-4 px-6 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="bg-teal-100 text-teal-800 rounded-full w-8 h-8 flex items-center justify-center mr-3">
                        {patient.code.charAt(1)}
                      </div>
                      <span className="font-medium">{patient.code}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 font-medium">{patient.nom}</td>
                  <td className="py-4 px-6">{patient.prenom}</td>
                  <td className="py-4 px-6">{patient.naissance}</td>
                  <td className="py-4 px-6 font-mono">{patient.NSS}</td>
                  <td className="py-4 px-6 text-right">
                    <Link 
                      href="/" 
                      className="inline-block text-sm bg-teal-500 hover:bg-teal-600 text-white py-2 px-4 rounded-lg transition-colors"
                    >
                      Voir
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredPatients.length === 0 && (
            <div className="text-center py-12">
              <Frown className="h-16 w-16 mx-auto text-gray-400" />
              <h3 className="text-xl font-medium text-gray-700 mt-4">Aucun patient trouvé</h3>
              <p className="text-gray-500 mt-2">Essayez de modifier votre recherche</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-6">
          <div className="text-gray-600">
            Affichage de 1 à {Math.min(filteredPatients.length, 10)} sur {filteredPatients.length} patients
          </div>
          <div className="flex space-x-2">
            <button className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors flex items-center">
              <ChevronLeft className="h-5 w-5 mr-1" /> Précédent
            </button>
            <button className="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors flex items-center">
              Suivant <ChevronRight className="h-5 w-5 ml-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
