'use client';
import { useState } from 'react';
import { Menu, User, FileText, BarChart2, HelpCircle, LogOut, BookOpen, UserPlus, MessageCircle } from 'lucide-react';

type Props = {
  onSelectSection: (section: string) => void;
};

export default function Sidebar({ onSelectSection }: Props) {
  const [open, setOpen] = useState(true);

  return (
    <div className={`h-screen bg-gradient-to-br from-[#e3e4e4] via-white to-[#82ddb0] border-r ${open ? 'w-64' : 'w-16'} transition-all duration-300 shadow-xl rounded-r-3xl`}>

      <button onClick={() => setOpen(!open)} className="p-3 flex items-center gap-3 hover:bg-[#d9f1eb] transition rounded-full font-semibold text-gray-800">
        <Menu />
      </button>
      <div className="mt-4 flex flex-col gap-4">
        <button onClick={() => onSelectSection('profil')} className="p-3 flex items-center gap-3 hover:bg-[#d9f1eb] transition rounded-full font-semibold text-gray-800">
          <User size={20} /> {open && 'Profil utilisateur'}
        </button>
        <button onClick={() => onSelectSection('carnet')} className="p-3 flex items-center gap-3 hover:bg-[#d9f1eb] transition rounded-full font-semibold text-gray-800">
          <BookOpen size={20} /> {open && 'Carnet de suivi'}
        </button>
        <button onClick={() => onSelectSection('historique')} className="p-3 flex items-center gap-3 hover:bg-[#d9f1eb] transition rounded-full font-semibold text-gray-800">
          <FileText size={20} /> {open && 'Historique'}
        </button>
        <button onClick={() => onSelectSection('statistiques')} className="p-3 flex items-center gap-3 hover:bg-[#d9f1eb] transition rounded-full font-semibold text-gray-800">
          <BarChart2 size={20} /> {open && 'Statistiques'}
        </button>
        <button onClick={() => onSelectSection('documents')} className="p-3 flex items-center gap-3 hover:bg-[#d9f1eb] transition rounded-full font-semibold text-gray-800">
          <FileText size={20} /> {open && 'Documents'}
        </button>
        <button onClick={() => onSelectSection('chat')} className="p-3 flex items-center gap-3 hover:bg-[#d9f1eb] transition rounded-full font-semibold text-gray-800">
          <MessageCircle size={20} /> {open && 'Chat'}
        </button>
        <button onClick={() => onSelectSection('medecins')} className="p-3 flex items-center gap-3 hover:bg-[#d9f1eb] transition rounded-full font-semibold text-gray-800">
          <UserPlus size={20} /> {open && 'Médecins'}
        </button>
        <button onClick={() => onSelectSection('aide')} className="p-3 flex items-center gap-3 hover:bg-[#d9f1eb] transition rounded-full font-semibold text-gray-800">
          <HelpCircle size={20} /> {open && 'Aide'}
        </button>
        <button onClick={() => alert('Déconnexion...')} className="p-3 flex items-center gap-3 hover:bg-[#d9f1eb] transition rounded-full font-semibold text-gray-800">
          <LogOut size={20} /> {open && 'Déconnexion'}
        </button>
      </div>
    </div>
  );
}
