"use client";

import React, { useState } from "react";
import { HiMenuAlt3 } from "react-icons/hi";
import Link from "next/link";
import { MdOutlineDashboard } from "react-icons/md";
import { FaUserCircle } from "react-icons/fa";
import { FaHandHoldingMedical, FaFolderPlus } from "react-icons/fa6";
import { LuMessageCircleMore } from "react-icons/lu";
import { BsGear } from "react-icons/bs";
import { IoMdLogOut } from "react-icons/io";

const Home = () => {
  const menus = [
    { name: "Dashboard", link: "/", icon: MdOutlineDashboard },
    { name: "User", link: "/", icon: FaUserCircle },
    { name: "Patient", link: "/patients", icon: FaHandHoldingMedical },
    { name: "Documents", link: "/", icon: FaFolderPlus },
    { name: "Messages", link: "/", icon: LuMessageCircleMore },
    { name: "Paramètres", link: "/", icon: BsGear },
    { name: "Déconnexion", link: "/", icon: IoMdLogOut },
  ];
  
  const [open, setOpen] = useState(true);

  return (
    <section className="flex gap-6 min-h-screen w-full bg-white"> {/* <-- Ajout ici */}
      <div
        className={`bg-[#034547] min-h-screen ${
          open ? "w-72" : "w-16"
        } duration-500 text-gray-100 px-4`}
      >
        <div className="py-3 flex justify-end">
          <HiMenuAlt3
            size={26}
            className="cursor-pointer"
            onClick={() => setOpen(!open)}
          />
        </div>
        <div className="mt-4 flex flex-col gap-4 relative">
          {menus?.map((menu, i) => (
            <Link
              href={menu?.link}
              key={i}
              className={`${
                menu?.margin && "mt-5"
              } group flex items-center text-xl gap-6 font-medium p-5 hover:bg-[#a3a3a3] rounded-md`}
            >
              <div>{React.createElement(menu?.icon, { size: "20" })}</div>
              <h2
                style={{
                  transitionDelay: `${i + 3}00ms`,
                }}
                className={`whitespace-pre duration-500 ${
                  !open && "opacity-0 translate-x-28 overflow-hidden"
                }`}
              >
                {menu?.name}
              </h2>
              <h2
                className={`${
                  open && "hidden"
                } absolute left-48 bg-[#032727] font-semibold whitespace-pre text-[#5bfaff] rounded-md drop-shadow-lg px-0 py-0 w-0 overflow-hidden group-hover:px-2 group-hover:py-1 group-hover:left-14 group-hover:duration-300 group-hover:w-fit`}
              >
                {menu?.name}
              </h2>
            </Link>
          ))}
        </div>
      </div>
      <div className="m-3 text-xl text-gray-900 font-semibold w-full">
  {/* Cartes du haut */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4 w-full">
    <div className="bg-white rounded-2xl shadow-lg p-18">
      <h3 className="text-[#530404] text-4xl font-bold mb-18">Patients suivis</h3>
      <p className="text-8xl font-extrabold text-gray-800">24</p>
    </div>
    <div className="bg-white rounded-2xl shadow-lg p-18">
      <h3 className="text-[#530404] text-4xl font-bold mb-18">Alertes glycémiques</h3>
      <p className="text-8xl font-extrabold text-red-600">3</p>
    </div>
    <div className="bg-white rounded-2xl shadow-lg p-18">
      <h3 className="text-[#530404] text-4xl font-bold mb-18">Rendez-vous à venir</h3>
      <p className="text-8xl font-extrabold text-gray-800">5</p>
    </div>
  </div>

  {/* Nouvelles cartes en bas */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-16 w-full mt-4">
    <div className="bg-[#f5f3f3] rounded-2xl shadow-xl p-10 h-125 flex flex-col  items-center">
      <h3 className="text-[#006b6f] text-4xl font-bold mb-4">Évolution HbA1c</h3>
      <p className="text-6xl font-extrabold text-blue-700">6.5%</p>
    </div>
    <div className="bg-[#f5f3f3] rounded-2xl shadow-2xl p-8 h-125 flex flex-col  items-center">
      <h3 className="text-[#006b6f] text-4xl font-bold mb-8">Bilan mensuel</h3>
      <p className="text-6xl font-extrabold text-green-600">Complet</p>
    </div>
  </div>
</div>
    </section>
  );
};

export default Home;
