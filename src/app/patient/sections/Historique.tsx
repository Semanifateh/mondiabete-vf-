'use client'

import { useState } from 'react'
import { format } from 'date-fns'

type SuiviData = {
  id: number
  date: string
  repas: string
  moment: string
  glycémie: string
  tension: string
  remarques?: string
}

const DUMMY_DATA: SuiviData[] = [
  {
    id: 1,
    date: '2025-07-15',
    repas: 'Déjeuner',
    moment: 'Avant repas',
    glycémie: '1.2',
    tension: '12/8',
    remarques: 'RAS',
  },
  {
    id: 2,
    date: '2025-07-15',
    repas: 'Dîner',
    moment: 'Après repas',
    glycémie: '1.6',
    tension: '13/8',
  },
  {
    id: 3,
    date: '2025-07-14',
    repas: 'Petit-déjeuner',
    moment: 'Avant repas',
    glycémie: '1.1',
    tension: '12/7',
  },
]

const Historique = () => {
  const [periode, setPeriode] = useState<'jour' | 'semaine' | 'mois' | 'tous'>('tous')
  const [tri, setTri] = useState<'date' | 'repas'>('date')

  const filtrerDonnees = () => {
    let dataFiltrée = [...DUMMY_DATA]

    if (periode !== 'tous') {
      const maintenant = new Date()

      dataFiltrée = dataFiltrée.filter((d) => {
        const dateDonnee = new Date(d.date)

        if (periode === 'jour') {
          return format(dateDonnee, 'yyyy-MM-dd') === format(maintenant, 'yyyy-MM-dd')
        }
        if (periode === 'semaine') {
          const semaineActuelle = format(maintenant, "yyyy-'W'II")
          return format(dateDonnee, "yyyy-'W'II") === semaineActuelle
        }
        if (periode === 'mois') {
          return (
            dateDonnee.getMonth() === maintenant.getMonth() &&
            dateDonnee.getFullYear() === maintenant.getFullYear()
          )
        }
        return true
      })
    }

    if (tri === 'date') {
      dataFiltrée.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    } else {
      dataFiltrée.sort((a, b) => a.repas.localeCompare(b.repas))
    }

    return dataFiltrée
  }

  const donnees = filtrerDonnees()

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4 text-black">Historique</h2>

      <div className="flex gap-4 mb-4">
        <select
          value={periode}
          onChange={(e) => setPeriode(e.target.value as any)}
          className="p-2 border rounded text-black"
        >
          <option value="tous">Tous</option>
          <option value="jour">Aujourd'hui</option>
          <option value="semaine">Cette semaine</option>
          <option value="mois">Ce mois-ci</option>
        </select>

        <select
          value={tri}
          onChange={(e) => setTri(e.target.value as any)}
          className="p-2 border rounded text-black"
        >
          <option value="date">Trier par date</option>
          <option value="repas">Trier par type de repas</option>
        </select>
      </div>

      <table className="min-w-full table-auto border">
        <thead>
          <tr className="bg-gray-400 text-black">
            <th className="px-4 py-2 border">Date</th>
            <th className="px-4 py-2 border">Repas</th>
            <th className="px-4 py-2 border">Moment</th>
            <th className="px-4 py-2 border">Glycémie</th>
            <th className="px-4 py-2 border">Tension</th>
            <th className="px-4 py-2 border">Remarques</th>
          </tr>
        </thead>
        <tbody>
          {donnees.map((d) => (
            <tr key={d.id} className="text-center text-black">
              <td className="border px-4 py-2">{d.date}</td>
              <td className="border px-4 py-2">{d.repas}</td>
              <td className="border px-4 py-2">{d.moment}</td>
              <td className="border px-4 py-2">{d.glycémie}</td>
              <td className="border px-4 py-2">{d.tension}</td>
              <td className="border px-4 py-2">{d.remarques || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Historique
