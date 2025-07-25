"use client";

import React, { useState, ReactNode } from "react";
import Link from "next/link";
import { HiMenuAlt3 } from "react-icons/hi";
import { MdOutlineDashboard } from "react-icons/md";
import { FaUserCircle } from "react-icons/fa";
import { FaHandHoldingMedical, FaFolderPlus } from "react-icons/fa6";
import { LuMessageCircleMore } from "react-icons/lu";
import { BsGear } from "react-icons/bs";
import { IoMdLogOut } from "react-icons/io";

interface MenuItem {
  name: string;
  link: string;
  icon: React.ElementType;
  margin?: boolean;
}

interface SidebarLayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: SidebarLayoutProps) {
  const menus: MenuItem[] = [
    { name: "Dashboard", link: "/medecin", icon: MdOutlineDashboard },
    { name: "Profil", link: "/medecin/ProfileMedecin", icon: FaUserCircle },
    { name: "Patient", link: "/medecin/patients", icon: FaHandHoldingMedical },
    { name: "Documents", link: "/medecin/Documents", icon: FaFolderPlus },
    { name: "Messages", link: "/medecin/Messages", icon: LuMessageCircleMore },
    { name: "Paramètres", link: "/medecin/Parametres", icon: BsGear },
    { name: "Déconnexion", link: "/", icon: IoMdLogOut },
  ];

  const [open, setOpen] = useState(true);

  return (
    <section className="flex gap-6 min-h-screen w-full bg-white">
      {/* Sidebar */}
      <div
        className={`bg-[#034547] min-h-screen ${
          open ? "w-72" : "w-16"
        } duration-500 text-gray-100 px-4 relative z-50`}
      >
        <div className="py-3 flex justify-end">
          <HiMenuAlt3
            size={26}
            className="cursor-pointer"
            onClick={() => setOpen(!open)}
          />
        </div>
        <div className="mt-4 flex flex-col gap-4 relative">
          {menus.map((menu, i) => (
            <Link
              href={menu.link}
              key={i}
              className={`${
                menu.margin && "mt-5"
              } group flex items-center text-xl gap-6 font-medium p-5 hover:bg-[#a3a3a3] rounded-md`}
            >
              <div>{React.createElement(menu.icon, { size: "20" })}</div>
              <h2
                style={{ transitionDelay: `${i + 3}00ms` }}
                className={`whitespace-pre duration-500 ${
                  !open && "opacity-0 translate-x-28 overflow-hidden"
                }`}
              >
                {menu.name}
              </h2>
              <h2
                className={`${
                  open && "hidden"
                } absolute left-48 bg-[#032727] font-semibold whitespace-pre text-[#5bfaff] rounded-md drop-shadow-lg px-0 py-0 w-0 overflow-hidden group-hover:px-2 group-hover:py-1 group-hover:left-14 group-hover:duration-300 group-hover:w-fit`}
              >
                {menu.name}
              </h2>
            </Link>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="m-3 text-xl text-gray-900 font-semibold w-full relative z-10">
        {children}
      </div>
    </section>
  );
}

