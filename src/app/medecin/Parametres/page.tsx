/* ***********************************************************
# Nom ........ : Page.tsx
# Description : Page de gestion des paramètres utilisateur
# Auteur ..... : Semani Fateh
# Version .... : V0.1 du 15/08/2025
# Licence .... : Réalisé dans le cadre du cours
#                Réalisation de programme
# Langage .... : TypeScript / React (Next.js)
*********************************************************** */


'use client';
import React, { useState } from 'react';
import { User, Settings, Languages, Lock } from 'lucide-react';
// Composant principal de la page
const SettingsPage = () => {
  // États pour les paramètres
  const [darkMode, setDarkMode] = useState(true); // Thème sombre activé/désactivé
  const [notifications, setNotifications] = useState(true); // Notifications activées/désactivées
  const [language, setLanguage] = useState('fr'); // Langue choisie
  const [email, setEmail] = useState('utilisateur@example.com');// Email utilisateur
  const [autoSave, setAutoSave] = useState(false);// Sauvegarde automatique activée/désactivée

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'} transition-colors duration-300`}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* En-tête */}
        <header className="mb-10">
          <h1 className="text-3xl font-bold mb-2">Paramètres</h1>
          <p className="text-gray-500">Gérez les préférences de votre compte</p>
        </header>

        {/* Grille de paramètres */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Section Compte */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/5">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <User className="h-5 w-5 mr-2" />
              Compte
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Adresse email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/20 rounded-lg px-4 py-2 border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <button className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg font-medium transition-colors">
                Changer le mot de passe
              </button>
            </div>
          </div>

          {/* Section Préférences */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/5">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Settings className="h-5 w-5 mr-2" />
              Préférences
            </h2>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-medium">Mode sombre</h3>
                  <p className="text-sm text-gray-400">Activer/désactiver le thème sombre</p>
                </div>
                <button 
                  onClick={() => setDarkMode(!darkMode)}
                  className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${darkMode ? 'bg-blue-500' : 'bg-gray-600'}`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${darkMode ? 'translate-x-6' : ''}`}></div>
                </button>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-medium">Notifications</h3>
                  <p className="text-sm text-gray-400">Activer les alertes par email</p>
                </div>
                <button 
                  onClick={() => setNotifications(!notifications)}
                  className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${notifications ? 'bg-blue-500' : 'bg-gray-600'}`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${notifications ? 'translate-x-6' : ''}`}></div>
                </button>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-medium">Sauvegarde automatique</h3>
                  <p className="text-sm text-gray-400">Enregistrer automatiquement vos modifications</p>
                </div>
                <button 
                  onClick={() => setAutoSave(!autoSave)}
                  className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${autoSave ? 'bg-blue-500' : 'bg-gray-600'}`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${autoSave ? 'translate-x-6' : ''}`}></div>
                </button>
              </div>
            </div>
          </div>

          {/* Section Langue */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/5">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Languages className="h-5 w-5 mr-2" />
              Langue
            </h2>
            
            <div className="space-y-2">
              {[
                { code: 'fr', name: 'Français' },
                { code: 'en', name: 'English' },
                { code: 'es', name: 'Español' },
                { code: 'de', name: 'Deutsch' }
              ].map((lang) => (
                <div 
                  key={lang.code} 
                  className={`flex items-center px-4 py-2 rounded-lg cursor-pointer transition-colors ${language === lang.code ? 'bg-blue-500' : 'hover:bg-white/10'}`}
                  onClick={() => setLanguage(lang.code)}
                >
                  <div className={`w-5 h-5 rounded-full border mr-3 flex items-center justify-center ${language === lang.code ? 'border-white' : 'border-gray-400'}`}>
                    {language === lang.code && <div className="w-3 h-3 bg-white rounded-full"></div>}
                  </div>
                  {lang.name}
                </div>
              ))}
            </div>
          </div>

          {/* Section Confidentialité */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/5">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Lock className="h-5 w-5 mr-2" />
              Confidentialité
            </h2>
            
            <div className="space-y-4">
              <button className="w-full text-left py-2 px-4 rounded-lg hover:bg-white/10 transition-colors">
                Politique de confidentialité
              </button>
              <button className="w-full text-left py-2 px-4 rounded-lg hover:bg-white/10 transition-colors">
                Conditions d'utilisation
              </button>
              <button className="w-full text-left py-2 px-4 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors">
                Supprimer mon compte
              </button>
            </div>
          </div>
        </div>

        {/* Boutons d'action */}
        <div className="flex justify-end gap-4 mt-10">
          <button className="px-6 py-2 border border-white/20 rounded-lg hover:bg-white/10 transition-colors">
            Annuler
          </button>
          <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors">
            Enregistrer les modifications
          </button>
        </div>
      </div>
    </div>
  );
};
// Export du composant pour l'utiliser ailleurs dans l'application
export default SettingsPage;
