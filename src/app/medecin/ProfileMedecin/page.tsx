"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Pencil,
  Mail,
  Phone,
  MapPin,
  Info,
  FlaskConical,
  GraduationCap
} from 'lucide-react';

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    name: "Dr. Jean Dupont",
    title: "Cardiologue",
    email: "jean.dupont@example.com",
    phone: "+33 6 12 34 56 78",
    location: "Paris, France",
    bio: "Spécialiste en diabétologie-endocrinologie avec plus de 10 ans d'expérience. Passionné par les innovations médicales et les soins personnalisés pour chaque patient.",
  });

  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode === 'true' || (!savedMode && isSystemDark)) {
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('darkMode', darkMode.toString());
  }, [darkMode]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'}`}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Mon Profil</h1>
          <button onClick={toggleDarkMode} className="p-2 rounded-full bg-gray-200 dark:bg-gray-700">
            {darkMode ? '🌞' : '🌙'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className={`rounded-2xl shadow-xl overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="relative h-40 bg-gradient-to-r from-blue-400 to-indigo-600"></div>
            <div className="px-6 pb-8 -mt-16">
              <div className="flex justify-center">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden shadow-lg">
                    <Image src="/profile-avatar.jpg" alt="Photo de profil" width={128} height={128} className="object-cover w-full h-full" />
                  </div>
                  {isEditing && (
                    <button className="absolute bottom-2 right-2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors">
                      <Pencil className="h-5 w-5 text-gray-700" />
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-6 text-center">
                {isEditing ? (
                  <input type="text" name="name" value={userData.name} onChange={handleInputChange} className="text-2xl font-bold bg-transparent border-b border-gray-300 focus:outline-none focus:border-blue-500 text-center w-full mb-2" />
                ) : (
                  <h2 className="text-2xl font-bold">{userData.name}</h2>
                )}
                {isEditing ? (
                  <input type="text" name="title" value={userData.title} onChange={handleInputChange} className="text-lg text-gray-500 bg-transparent border-b border-gray-300 focus:outline-none focus:border-blue-500 text-center w-full" />
                ) : (
                  <p className="text-lg text-gray-500">{userData.title}</p>
                )}
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center">
                  <Mail className={`h-6 w-6 mr-3 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                  {isEditing ? (
                    <input type="email" name="email" value={userData.email} onChange={handleInputChange} className="flex-1 bg-transparent border-b border-gray-300 focus:outline-none focus:border-blue-500" />
                  ) : (
                    <span>{userData.email}</span>
                  )}
                </div>
                <div className="flex items-center">
                  <Phone className={`h-6 w-6 mr-3 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                  {isEditing ? (
                    <input type="tel" name="phone" value={userData.phone} onChange={handleInputChange} className="flex-1 bg-transparent border-b border-gray-300 focus:outline-none focus:border-blue-500" />
                  ) : (
                    <span>{userData.phone}</span>
                  )}
                </div>
                <div className="flex items-center">
                  <MapPin className={`h-6 w-6 mr-3 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                  {isEditing ? (
                    <input type="text" name="location" value={userData.location} onChange={handleInputChange} className="flex-1 bg-transparent border-b border-gray-300 focus:outline-none focus:border-blue-500" />
                  ) : (
                    <span>{userData.location}</span>
                  )}
                </div>
              </div>

              <div className="mt-6 flex justify-between">
                <button onClick={() => setIsEditing(!isEditing)} className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium hover:opacity-90 transition-opacity">
                  {isEditing ? "Annuler" : "Modifier"}
                </button>
                {isEditing && (
                  <button onClick={handleSubmit} className="px-5 py-2 bg-gradient-to-r from-green-500 to-teal-600 text-white font-medium rounded-lg hover:opacity-90 transition-opacity">
                    Enregistrer
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <div className={`rounded-2xl shadow-xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">À propos</h3>
                <div className={`h-1 flex-1 mx-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}></div>
                <Info className="h-6 w-6 text-gray-500" />
              </div>
              {isEditing ? (
                <textarea name="bio" value={userData.bio} onChange={handleInputChange} rows={4} className="w-full bg-transparent border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              ) : (
                <p className={`leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{userData.bio}</p>
              )}
            </div>

            <div className={`rounded-2xl shadow-xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Spécialités médicales</h3>
                <div className={`h-1 flex-1 mx-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}></div>
                <FlaskConical className="h-6 w-6 text-gray-500" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['Diabétologie', 'Endocrinologie', 'Éducation thérapeutique', 'Nutrition'].map((specialty, index) => (
                  <div key={index} className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-3 ${darkMode ? 'bg-blue-500' : 'bg-blue-600'}`}></div>
                    <span>{specialty}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`rounded-2xl shadow-xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Diplômes et Certifications</h3>
                <div className={`h-1 flex-1 mx-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}></div>
                <GraduationCap className="h-6 w-6 text-gray-500" />
              </div>
              <div className="space-y-4">
                {[
                  { year: "2012", title: "Spécialisation en Diabétologie", institution: "Hôpital Bichat" },
                  { year: "2015", title: "Doctorat en Médecine", institution: "Université de Paris" },
                  { year: "2018", title: "Certification en Éducation Thérapeutique du Diabète", institution: "Société Francophone du Diabète" }
                ].map((item, index) => (
                  <div key={index} className="flex">
                    <div className={`flex flex-col items-center mr-4 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                      <div className="w-8 h-8 rounded-full flex items-center justify-center border-2 border-current">
                        <div className="w-2 h-2 rounded-full bg-current"></div>
                      </div>
                      {index < 2 && <div className={`h-full w-0.5 ${darkMode ? 'bg-gray-600' : 'bg-gray-300'}`}></div>}
                    </div>
                    <div className="pb-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-800'}`}>{item.year}</span>
                      <h4 className="font-semibold mt-2">{item.title}</h4>
                      <p className={darkMode ? 'text-gray-400' : 'text-gray-500'}>{item.institution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
