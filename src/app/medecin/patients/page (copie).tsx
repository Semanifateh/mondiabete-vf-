"use client";

import React from "react";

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
  creerPatient(4, "Zahir", "Fatima", "1975-09-23", "516161616"),
  creerPatient(5, "Zahir", "Fatima", "1975-09-23", "516161616"),
  creerPatient(6, "Zahir", "Fatima", "1975-09-23", "516161616"),
  creerPatient(7, "Zahir", "Fatima", "1975-09-23", "516161616"),
  creerPatient(8, "Dupont", "Jean", "1980-04-12", "516161616"),
  creerPatient(9, "Dupont", "Jean", "1980-04-12", "516161616"),
  creerPatient(10, "Dupont", "Jean", "1980-04-12", "516161616"),
  creerPatient(11, "Dupont", "Jean", "1980-04-12", "123584554"),
  creerPatient(12, "Zahir", "Fatima", "1975-09-23", "6464231651"),
  creerPatient(13, "Leclerc", "Marc", "1990-02-05", "516161616"),
  creerPatient(14, "Zahir", "Fatima", "1975-09-23", "516161616"),
  creerPatient(15, "Zahir", "Fatima", "1975-09-23", "516161616"),
];

export default function ListePatients() {
  return (
    <>
      {/* Fond d’écran */}
      <div
        className="fixed inset-0 z-0 w-screen h-screen bg-[#d1e7d3] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/liste4.jpeg')" }}
      />

      {/* Titre */}
      <header className="w-full bg-[#195558] shadow-md py-4 mb-6 rounded-lg relative z-10">
        <h1 className="text-4xl font-bold text-[#7fccb2] text-center">
          Liste des patients
        </h1>
      </header>

      {/* Tableau */}
      <div className="w-[900px] mx-auto bg-white/80 rounded-lg shadow overflow-y-auto max-h-[70vh] relative z-10">
        <table className="min-w-full table-fixed">
          <thead className="bg-[#022124] text-[#27def7] sticky top-0 z-40">
            <tr>
              <th className="py-3 px-6 text-left">Code</th>
              <th className="py-3 px-6 text-left">Nom</th>
              <th className="py-3 px-6 text-left">Prénom</th>
              <th className="py-3 px-6 text-left">Date de naissance</th>
              <th className="py-3 px-6 text-left">Numéro SS</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient, index) => (
              <tr
                key={patient.code + patient.NSS + index}
                className="border-b text-[#050505] hover:bg-[#e49d9d] text-lg"
              >
                <td className="py-3 px-6">{patient.code}</td>
                <td className="py-3 px-6">{patient.nom}</td>
                <td className="py-3 px-6">{patient.prenom}</td>
                <td className="py-3 px-6">{patient.naissance}</td>
                <td className="py-3 px-6">{patient.NSS}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

