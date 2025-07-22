"use client";

import React from "react";

const patients = [
  {
    code: "P001",
    nom: "Dupont",
    prenom: "Jean",
    naissance: "1980-04-12",
  },
  {
    code: "P002",
    nom: "Zahir",
    prenom: "Fatima",
    naissance: "1975-09-23",
  },
  {
    code: "P003",
    nom: "Leclerc",
    prenom: "Marc",
    naissance: "1990-02-05",
  },
];

export default function ListePatients() {
  return (
    <div className="p-10 " >
      <h1 className="text-5xl font-bold text-[#b31698]  mb-8">
        Liste des patients
      </h1>

      <table className="min-w-full bg-[#ffffff] rounded-lg shadow overflow-hidden">
        <thead>
          <tr className="bg-[#064d52] text-white text-lg">
            <th className="py-3 px-6 text-left">Code</th>
            <th className="py-3 px-6 text-left">Nom</th>
            <th className="py-3 px-6 text-left">Prénom</th>
            <th className="py-3 px-6 text-left">Date de naissance</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr
              key={patient.code}
              className="border-b text-gray-700 hover:bg-[#a3a1a1]  text-lg "
            >
              <td className="py-3 px-6 text-[#ffff]">{patient.code}</td>
              <td className="py-3 px-6 text-[#ffff]">{patient.nom}</td>
              <td className="py-3 px-6 text-[#ffff] ">{patient.prenom}</td>
              <td className="py-3 px-6 text-[#ffff]">{patient.naissance}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

