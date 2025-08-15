/* ***********************************************************
# Nom ........ : layout.tsx
# Description : Layout de la sidebar pour le médecin avec gestion
#                de l'affichage des menus et de la déconnexion.
# Auteur ..... : Semani Fateh
# Version .... : V0.1 du 15/08/2025
# Licence .... : Réalisé dans le cadre du cours
#                Réalisation de programme
# Langage .... : TypeScript / React / Next.js
*********************************************************** */



'use client';

import React, { useState, ReactNode, useEffect } from "react"; // Import React et hooks
import Link from "next/link";    // Composant pour les liens internes Next.js
import { HiMenuAlt3 } from "react-icons/hi";  // Icône du menu
import { MdOutlineDashboard } from "react-icons/md";  // Icône du dashboard
import { FaUserCircle } from "react-icons/fa"; // Icône du profil
import { FaHandHoldingMedical, FaFolderPlus } from "react-icons/fa6"; // Icônes patients et documents
import { LuMessageCircleMore } from "react-icons/lu"; // Icône message
import { BsGear } from "react-icons/bs";  // Icône paramètres
import { IoMdLogOut } from "react-icons/io";  // Icône déconnexion
import { useRouter, usePathname } from "next/navigation";  // Hooks Next.js pour navigation et route actuelle

// Définition d'un type pour les éléments du menu
interface MenuItem {
  name: string;
  link: string;
  icon: React.ElementType;
  margin?: boolean;
}
// Props du composant Layout
interface SidebarLayoutProps {
  children: ReactNode;
}
// Composant principal Layout
export default function Layout({ children }: SidebarLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const menus: MenuItem[] = [
    { name: "Dashboard", link: "/medecin", icon: MdOutlineDashboard },
    // <-- Utilise le chemin en minuscules et simple "profile"
    { name: "Profil", link: "/medecin/profile", icon: FaUserCircle },
    { name: "Patient", link: "/medecin/patients", icon: FaHandHoldingMedical },
    { name: "Documents", link: "/medecin/documents", icon: FaFolderPlus },
    { name: "Messages", link: "/medecin/messages", icon: LuMessageCircleMore },
    { name: "Paramètres", link: "/medecin/Parametres", icon: BsGear },
    // la déconnexion est gérée par un bouton (voir plus bas)
  ];

  const [open, setOpen] = useState(true);
  const [userName, setUserName] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
// Récupère les informations de l'utilisateur depuis le localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const u = JSON.parse(raw);
        setUserName(u?.full_name ?? u?.name ?? null);
        setUserEmail(u?.email ?? null);
      }
    } catch (e) {
      console.error('Sidebar: parse user failed', e);
    }
  }, []);

 // Fonction pour gérer la déconnexion

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
    router.push('/'); // ou '/'
  };

  return (
    <section className="flex gap-6 min-h-screen w-full bg-white">
      {/* Sidebar */}
      <div
        className={`bg-[#034547] min-h-screen ${open ? "w-72" : "w-16"} duration-500 text-gray-100 px-4 relative z-50`}
      >
        <div className="py-3 flex justify-end">
          <HiMenuAlt3 size={26} className="cursor-pointer" onClick={() => setOpen(!open)} />
        </div>

        <div className="px-4 mb-6">
          <div className="text-sm text-gray-200">Connecté en tant que</div>
          <div className="font-semibold text-lg truncate">{userName ?? 'Médecin'}</div>
          <div className="text-xs text-gray-300 truncate">{userEmail ?? ''}</div>
        </div>

        <div className="mt-4 flex flex-col gap-4 relative">
          {menus.map((menu, i) => {
            const active = pathname === menu.link || (menu.link !== '/medecin' && pathname?.startsWith(menu.link));
            return (
              <Link
                href={menu.link}
                key={i}
                className={`group flex items-center text-xl gap-6 font-medium p-5 rounded-md transition-colors ${
                  active ? 'bg-[#065b5b] text-white' : 'hover:bg-[#a3a3a3] text-gray-100'
                }`}
              >
                <div>{React.createElement(menu.icon, { size: 20 })}</div>
                <h2 className={`whitespace-pre duration-500 ${!open && "opacity-0 translate-x-28 overflow-hidden"}`}>{menu.name}</h2>
              </Link>
            );
          })}

          <button
            onClick={handleLogout}
            className="group flex items-center text-xl gap-6 font-medium p-5 hover:bg-[#a3a3a3] rounded-md mt-4 text-left w-full"
          >
            <div>{React.createElement(IoMdLogOut, { size: 20 })}</div>
            <h2 className={`duration-500 ${!open && "opacity-0 translate-x-28 overflow-hidden"}`}>Déconnexion</h2>
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="m-3 text-xl text-gray-900 font-semibold w-full relative z-10">
        {children}
      </div>
    </section>
  );
}

