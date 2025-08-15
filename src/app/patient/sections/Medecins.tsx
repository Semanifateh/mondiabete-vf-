'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { fetchAllDoctors, fetchWithAuth } from '@/lib/api'
import { User } from '@/lib/types'

export default function MedecinsPage() {
  const [medecins, setMedecins] = useState<User[]>([])
  const [medecinSelectionne, setMedecinSelectionne] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadMedecins = async () => {
      try {
        const data = await fetchAllDoctors()
        setMedecins(data)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadMedecins()
  }, [])

  const handleConfirmation = async () => {
    if (!medecinSelectionne) return
    try {
      const medecin = medecins.find(m => m.id === medecinSelectionne)
      if (!medecin) return
      
      const response = await fetchWithAuth(`/users/add-doctor/${medecin.doctor_code}`, {
        method: 'POST'
      })
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || 'Échec de la sélection')
      }
      
      alert(`Vous avez sélectionné ${medecin.first_name} ${medecin.last_name} comme médecin traitant`)
    } catch (err: any) {
      alert(`Erreur: ${err.message}`)
    }
  }

  if (loading) return <div className="p-4">Chargement...</div>
  if (error) return <div className="p-4 text-red-500">Erreur: {error}</div>

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-6 text-black">Choisissez votre médecin</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {medecins.map((medecin) => (
          <div
            key={medecin.id}
            className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
              medecinSelectionne === medecin.id
                ? 'border-green-500 bg-green-50'
                : 'border-gray-300 hover:border-blue-300'
            }`}
            onClick={() => setMedecinSelectionne(medecin.id)}
          >
            <div className="flex items-center mb-4">
              <div className="relative w-16 h-16 mr-4">
                <Image
                  src={medecin.photo || '/default-avatar.png'}
                  alt={`${medecin.first_name} ${medecin.last_name}`}
                  fill
                  className="rounded-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-black">Dr. {medecin.first_name} {medecin.last_name}</h3>
                <p className="text-gray-600">{medecin.specialite || 'Médecine générale'}</p>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <button 
                className="text-blue-600 hover:underline"
                onClick={(e) => {
                  e.stopPropagation();
                  alert(`Profil du Dr. ${medecin.first_name} ${medecin.last_name}\nSpécialité: ${medecin.specialite || 'Médecine générale'}`);
                }}
              >
                Voir le profil
              </button>
              {medecinSelectionne === medecin.id && (
                <span className="text-green-600 font-bold">✓ Sélectionné</span>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 flex justify-end">
        <button
          disabled={!medecinSelectionne}
          onClick={handleConfirmation}
          className={`px-6 py-3 rounded-full font-bold ${
            medecinSelectionne
              ? 'bg-[#0d6b88] text-white hover:bg-[#65a2b4]'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Confirmer la sélection
        </button>
      </div>
    </div>
  )
}

