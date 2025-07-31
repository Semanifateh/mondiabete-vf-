'use client';

import React, { useState } from 'react';
import Image from 'next/image';

export default function Profil() {
  const [photo, setPhoto] = useState<string | null>(null);
  const [userName, setUserName] = useState('Andrea Amancio');

  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPhoto(imageUrl);
    }
  };

  const handlePhotoRemove = () => {
    setPhoto(null);
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <div className="flex flex-col items-center space-y-4">
        <div className="relative w-32 h-32">
          {photo ? (
            <Image
              src={photo}
              alt="Photo de profil"
              className="rounded-full object-cover"
              fill
            />
          ) : (
            <div className="w-32 h-32 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 text-sm">
              Pas de photo
            </div>
          )}
        </div>

        <div className="space-x-2">
          <label className="bg-[#0d6b88] text-white font-bold px-8 py-3 rounded-full shadow hover:bg-[#65a2b4] transition">
            Modifier
            <input type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
          </label>
          {photo && (
            <button
              onClick={handlePhotoRemove}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Supprimer
            </button>
          )}
        </div>

        <h2 className="text-xl font-semibold text-center text-black">{userName}</h2>
      </div>
    </div>
  );
}
