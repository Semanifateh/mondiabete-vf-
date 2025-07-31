'use client';
import { useState } from 'react';
import Sidebar from './Sidebar';
import Profil from './sections/Profil';
import Carnet from './sections/Carnet';
import Historique from './sections/Historique';
import Statistiques from './sections/Statistiques';
import Documents from './sections/Documents';
import Aide from './sections/Aide';

export default function PatientPage() {
  const [section, setSection] = useState('profil');

  const renderSection = () => {
    switch (section) {
      case 'profil':
        return <Profil />;
      case 'carnet':
        return <Carnet />;
      case 'historique':
        return <Historique />;
      case 'statistiques':
        return <Statistiques />;
      case 'documents':
        return <Documents />;
      case 'aide':
        return <Aide />;
      default:
        return <Profil />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e3e4e4] via-white to-[#82ddb0] flex">
      <Sidebar onSelectSection={setSection} />
      <main className="flex-grow p-12 max-w-7xl mx-auto">{renderSection()}</main>
    </div>
  );
}
