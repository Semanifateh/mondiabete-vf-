/* ***********************************************************
# Nom ........ : page.tsx
# Description : Page principale d’authentification du frontend
#               avec gestion de l'affichage du login, aide,
#               et redirection vers l'inscription. Intègre
#               également la mise en page d'accueil.
# Auteur ..... : Semani Fateh
# Version .... : V0.1 du 15/08/2025
# Licence .... : Réalisé dans le cadre du cours
#                Réalisation de programme
# Langage .... : TypeScript / Next.js (Frontend)
*********************************************************** */



"use client";

import { useState } from "react";
import LoginForm from "./LoginForm";
import Link from "next/link";

export default function AuthPage() {
// État pour gérer l'ouverture/fermeture du menu Aide
  const [aideOuvert, setAideOuvert] = useState(false);
// État pour gérer l'affichage du formulaire de login
  const [loginVisible, setLoginVisible] = useState(false);
// Fonction pour basculer l'affichage du menu Aide
  const toggleAide = () => setAideOuvert(!aideOuvert);
// Fonction pour basculer l'affichage du formulaire de login
  const toggleLogin = () => setLoginVisible(!loginVisible);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e3e4e4] via-white to-[#82ddb0] flex flex-col">
      {/* Barre du haut */}
      <header className="flex justify-between items-center bg-white shadow-md rounded-b-3xl mx-6 mt-6 px-8 py-6">
        <h1 className="text-5xl font-extrabold text-[#064d52] tracking-tight">
          MonDiabète
        </h1>

        {/* Barre de recherche */}
        <div className="flex items-center flex-grow max-w-lg bg-gray-100 rounded-full px-5 py-3 shadow-inner mx-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gray-400 mr-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1116.65 6.65a7.5 7.5 0 010 10.6z"
            />
          </svg>
          <input
            type="text"
            placeholder="Rechercher..."
            className="w-full bg-transparent focus:outline-none text-gray-700 placeholder-gray-400 text-lg"
          />
        </div>

        {/* Aide + Connexion/Inscription */}
        <div className="flex items-center space-x-6 ml-8 relative">
          {/* Aide */}
          <div className="relative">
            <button
              onClick={toggleAide}
              className="bg-gray-200 text-gray-800 font-semibold px-5 py-2 rounded-full shadow hover:bg-gray-300 transition"
            >
              Aide
            </button>

            {aideOuvert && (
              <div className="absolute left-0 mt-2 w-56 bg-white text-gray-900 rounded-xl shadow-lg z-20 ring-1 ring-gray-200">
                <ul className="divide-y divide-gray-100">
                  {[
                    "Contactez-nous",
                    "Demandez à la communauté",
                    "Posez-nous une question",
                    "FAQ",
                  ].map((item) => (
                    <li
                      key={item}
                      className="px-5 py-3 hover:bg-gray-50 cursor-pointer transition"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Connexion */}
          <div className="relative">
            <button
              onClick={toggleLogin}
              className="bg-[#0d6b88] text-white font-bold px-8 py-3 rounded-full shadow hover:bg-[#65a2b4] transition"
            >
              Connexion
            </button>

            {loginVisible && (
              <div className="absolute right-0 mt-4 w-120 bg-white shadow-lg rounded-xl p-6 py-20  z-30 ring-1 ring-gray-200">
                <LoginForm />
              </div>
            )}
          </div>

          {/* Inscription */}
          <Link href="/register">
          <button className="bg-transparent border-2 border-blue-600 text-blue-600 font-bold px-8 py-3 rounded-full shadow hover:bg-blue-50 transition">
            Inscription
          </button>
          </Link>
        </div>
      </header>

      {/* Contenu principal */}
      <main className="flex flex-grow px-12 py-16 gap-28 max-w-7xl mx-auto overflow-auto">
        {/* Image à gauche */}
        <div className="w-[40%] flex items-center justify-center">
          <img
            src="/diabete-type2.jpg"
            alt="Diabète Type 2"
            className="rounded-3xl shadow-xl max-w-full h-[500px] object-cover"
          />
        </div>

        {/* Texte à droite */}
        <div className="w-[60%] flex flex-col justify-center">
          <h2 className="text-9xl font-extrabold text-[#0ca1a1] mb-6">
            Ta santé
          </h2>
          <p className="text-8xl text-gray-700 mb-6">Mérite ton attention...</p>
          <p className="text-4xl text-[#30adad] font-medium">
            Surveille ta glycémie au quotidien.
          </p>
        </div>
      </main>

      {/* Section informative */}
      <section className="flex px-12 py-20 gap-16 max-w-7xl mx-auto">
        {/* Colonne texte à gauche */}
        <div className="w-[60%] text-black text-3xl">
          <h2 className="text-5xl font-bold text-[#011414] mb-8">
            Qu’est-ce que le diabète ?
          </h2>
          <p className="text-2xl mb-6">
            Le diabète est une maladie chronique qui se manifeste lorsque le
            taux de sucre (glucose) dans le sang est trop élevé...
          </p>
          <p className="text-2xl mb-6">
            Quand cette régulation ne fonctionne plus, le glucose reste dans le
            sang, ce qui peut entraîner des complications...
          </p>

          <h3 className="text-5xl font-semibold text-[#030808] mt-10 mb-4">
            Les principaux types de diabète :
          </h3>
          <ul className="list-disc pl-6 text-2xl space-y-4">
            <li>Diabète de type 2 : le plus fréquent... </li>
            <li>Prédiabète : stade précoce...</li>
            <li>Diabète de type 1 : maladie auto-immune...</li>
            <li>Diabète gestationnel : pendant la grossesse...</li>
            <li>Autres formes plus rares comme le MODY...</li>
          </ul>

          <h3 className="text-5xl font-semibold text-[#040a0a] mt-10 mb-4">
            Symptômes
          </h3>
          <ul className="list-disc pl-6 text-2xl space-y-2">
            <li>Soif excessive</li>
            <li>Besoin fréquent d’uriner</li>
            <li>Fatigue persistante</li>
            <li>Vision floue</li>
          </ul>

          <h3 className="text-5xl font-semibold text-[#030808] mt-10 mb-4">
            Causes
          </h3>
          <ul className="list-disc pl-6 text-2xl space-y-2">
            <li>Résistance à l’insuline</li>
            <li>Maladies auto-immunes</li>
            <li>Facteurs hormonaux</li>
          </ul>

          <h3 className="text-5xl font-semibold text-[#020707] mt-10 mb-4">
            Complications possibles
          </h3>
          <ul className="list-disc pl-6 text-2xl space-y-2">
            <li>Maladies cardiovasculaires</li>
            <li>Atteintes des reins, des yeux, des nerfs</li>
            <li>Hyperglycémie ou hypoglycémie sévère</li>
          </ul>
        </div>

        {/* Colonne images à droite */}
        <div className="w-[40%] flex flex-col gap-8 items-center mt-90">
          <img
            src="/diabete.png"
            alt="Prévention diabète"
            className="rounded-3xl shadow-xl w-full h-auto"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#074652] text-white py-2 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <p className="mb-4 md:mb-4 text-2xl">
            &copy; 2025 MonDiabete.           </p>

          <div className="flex space-x-6">
            {/* Twitter */}
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="hover:text-blue-400 transition">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 01-3.14.86 5.48 5.48 0 002.4-3.03..." />
              </svg>
            </a>
            {/* Facebook */}
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-blue-600 transition">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M22 12a10 10 0 10-11.5 9.87v-7h-2v-3h2..." />
              </svg>
            </a>
            {/* Instagram */}
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-pink-500 transition">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5..." />
              </svg>
            </a>
            {/* YouTube */}
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover:text-red-600 transition">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M19.8 7.2s-.2-1.4-.82-2a3.34 3.34..." />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
