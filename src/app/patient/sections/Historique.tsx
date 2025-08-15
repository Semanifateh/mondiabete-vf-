'use client'

import { useEffect, useState } from 'react'
import { format, parseISO } from 'date-fns'
import { fr } from 'date-fns/locale'
import { fetchCurrentUser, fetchGlycemias } from '@/lib/api'

type SuiviData = {
  id: number
  date: string
  repas: string
  moment: string
  glycémie: string
  tension?: string
  remarques?: string
}

const Historique = () => {
  const [periode, setPeriode] = useState<'jour' | 'semaine' | 'mois' | 'tous'>('tous')
  const [tri, setTri] = useState<'date' | 'repas'>('date')
  const [donnees, setDonnees] = useState<SuiviData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const chargerDonnees = async () => {
      setLoading(true)
      setError(null)
      try {
        // Récupération de l'utilisateur courant
        const user = await fetchCurrentUser()
        if (!user) throw new Error('Utilisateur non authentifié')

        // Récupération des glycémies selon le rôle
        let glycemiasData: any[] = []
        if (user.role === 'client') {
          glycemiasData = await fetchGlycemias(user.id)
        } else {
          // Pour un médecin, récupérer le premier patient par exemple
          // Ici on pourrait itérer sur tous les patients
          glycemiasData = [] // placeholder pour les clients du médecin
        }

        // Adaptation des données backend
        const mapped: SuiviData[] = glycemiasData.map((item: any) => ({
          id: item.id,
          date: format(parseISO(item.timestamp), 'dd/MM/yyyy HH:mm', { locale: fr }),
          repas: item.meal || 'Non spécifié',
          moment: item.before_meal != null ? (item.before_meal ? 'Avant repas' : 'Après repas') : 'Non spécifié',
          glycémie: item.value.toString(),
          tension: item.tension || undefined,
          remarques: item.remarks || '-'
        }))
        setDonnees(mapped)
      } catch (err: any) {
        setError(err.message || 'Erreur de chargement')
      } finally {
        setLoading(false)
      }
    }

    chargerDonnees()
  }, [])

  const filtrerDonnees = () => {
    let dataFiltrée = [...donnees]

    if (periode !== 'tous') {
      const maintenant = new Date()
      dataFiltrée = dataFiltrée.filter((d) => {
        const dateDonnee = parseISO(d.date.split(' ')[0].split('/').reverse().join('-')) // dd/MM/yyyy -> yyyy-MM-dd
        if (periode === 'jour') {
          return dateDonnee.getDate() === maintenant.getDate() &&
                 dateDonnee.getMonth() === maintenant.getMonth() &&
                 dateDonnee.getFullYear() === maintenant.getFullYear()
        }
        if (periode === 'semaine') {
          const diffTemps = maintenant.getTime() - dateDonnee.getTime()
          const diffJours = diffTemps / (1000 * 3600 * 24)
          return diffJours < 7
        }
        if (periode === 'mois') {
          return dateDonnee.getMonth() === maintenant.getMonth() &&
                 dateDonnee.getFullYear() === maintenant.getFullYear()
        }
        return true
      })
    }

    if (tri === 'date') {
      dataFiltrée.sort((a, b) => parseISO(b.date.split(' ')[0].split('/').reverse().join('-')).getTime() -
                               parseISO(a.date.split(' ')[0].split('/').reverse().join('-')).getTime())
    } else {
      dataFiltrée.sort((a, b) => a.repas.localeCompare(b.repas))
    }

    return dataFiltrée
  }

  if (loading) return <p className="text-black text-center p-4">Chargement en cours...</p>
  if (error) return <p className="text-red-600 text-center p-4">{error}</p>

  const donneesAffichees = filtrerDonnees()

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4 text-black">Historique</h2>

      <div className="flex flex-wrap gap-4 mb-4">
        <select
          value={periode}
          onChange={(e) => setPeriode(e.target.value as any)}
          className="p-2 border rounded bg-white text-black"
        >
          <option value="tous">Toutes les périodes</option>
          <option value="jour">Aujourd'hui</option>
          <option value="semaine">Cette semaine</option>
          <option value="mois">Ce mois-ci</option>
        </select>

        <select
          value={tri}
          onChange={(e) => setTri(e.target.value as any)}
          className="p-2 border rounded bg-white text-black"
        >
          <option value="date">Trier par date</option>
          <option value="repas">Trier par repas</option>
        </select>
      </div>

      {donneesAffichees.length === 0 ? (
        <p className="text-center text-black p-4">Aucune donnée disponible</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border border-gray-300">
            <thead>
              <tr className="bg-[#0d6b88] text-white">
                <th className="px-4 py-2 border">Date</th>
                <th className="px-4 py-2 border">Repas</th>
                <th className="px-4 py-2 border">Moment</th>
                <th className="px-4 py-2 border">Glycémie (mg/dL)</th>
                <th className="px-4 py-2 border">Tension</th>
                <th className="px-4 py-2 border">Remarques</th>
              </tr>
            </thead>
            <tbody>
              {donneesAffichees.map((d) => (
                <tr key={d.id} className="hover:bg-gray-50">
                  <td className="border px-4 py-2 text-black">{d.date}</td>
                  <td className="border px-4 py-2 text-black">{d.repas}</td>
                  <td className="border px-4 py-2 text-black">{d.moment}</td>
                  <td className="border px-4 py-2 text-black font-medium">{d.glycémie}</td>
                  <td className="border px-4 py-2 text-black">{d.tension || '-'}</td>
                  <td className="border px-4 py-2 text-black">{d.remarques}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default Historique

