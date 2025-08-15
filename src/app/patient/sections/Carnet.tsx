'use client'

import { useState } from 'react'
import { fetchWithAuth } from '@/lib/api'

type Repas = 'Petit-déjeuner' | 'Déjeuner' | 'Dîner'
type Moment = 'Avant repas' | 'Après repas'

interface FormState {
  glycémie: string
  tension: string
  remarques: string
}

export default function CarnetSuivi() {
  const [repasActuel, setRepasActuel] = useState<Repas | null>(null)
  const [momentActuel, setMomentActuel] = useState<Moment | null>(null)
  const [formVisible, setFormVisible] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState<FormState>({ glycémie: '', tension: '', remarques: '' })

  const handleClick = (repas: Repas, moment: Moment) => {
    setRepasActuel(repas)
    setMomentActuel(moment)
    setFormVisible(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      // Convertir la tension en nombre si possible
      let tensionValue: number | null = null;
      if (form.tension) {
        // Extraire le premier nombre avant le '/'
        const match = form.tension.match(/^(\d+)/);
        if (match) {
          tensionValue = parseInt(match[1], 10);
        }
      }

      // Préparation des données pour le backend
      const data = {
        value: parseFloat(form.glycémie),
        remarks: form.remarques || null,
        tension: tensionValue,  // Ajout de la tension convertie
        meal: repasActuel,
        before_meal: momentActuel === 'Avant repas'
      }

      // Envoi des données au backend
      const res = await fetchWithAuth('/glycemias', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}))
        throw new Error(errData.detail || 'Erreur lors de l’enregistrement')
      }

      alert('Données enregistrées avec succès ✅')
      setFormVisible(false)
      setForm({ glycémie: '', tension: '', remarques: '' })
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  const repasList: Repas[] = ['Petit-déjeuner', 'Déjeuner', 'Dîner']

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4 text-black">Carnet de suivi</h2>
      {repasList.map((repas) => (
        <div key={repas} className="mb-6">
          <h3 className="text-xl font-semibold mb-2 text-black">{repas}</h3>
          <div className="flex gap-4">
            {(['Avant repas', 'Après repas'] as Moment[]).map((moment) => (
              <button
                key={moment}
                className="bg-[#0d6b88] text-white font-bold px-8 py-3 rounded-full shadow hover:bg-[#65a2b4] transition"
                onClick={() => handleClick(repas, moment)}
              >
                {moment}
              </button>
            ))}
          </div>
        </div>
      ))}

      {formVisible && (
        <form onSubmit={handleSubmit} className="bg-gray-100 p-4 rounded shadow-md w-full max-w-md">
          <h4 className="text-lg font-bold mb-2">
            {repasActuel} – {momentActuel}
          </h4>

          {error && <p className="text-red-600 mb-2">{error}</p>}

          <div className="mb-2">
            <label className="block font-medium">Glycémie (mg/dL)</label>
            <input
              type="number"
              name="glycémie"
              value={form.glycémie}
              onChange={handleChange}
              step="0.1"
              min="0"
              className="w-full border rounded p-2"
              required
            />
          </div>
          <div className="mb-2">
            <label className="block font-medium">Tension (optionnelle)</label>
            <input
              type="text"
              name="tension"
              value={form.tension}
              onChange={handleChange}
              placeholder="Ex: 120/80"
              className="w-full border rounded p-2"
            />
            <p className="text-xs text-gray-500 mt-1">
              Seule la valeur systolique (avant le '/') sera enregistrée
            </p>
          </div>
          <div className="mb-2">
            <label className="block font-medium">Remarques</label>
            <textarea
              name="remarques"
              value={form.remarques}
              onChange={handleChange}
              placeholder="Notes supplémentaires..."
              className="w-full border rounded p-2"
            />
          </div>
          <div className="flex justify-between">
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:bg-gray-400"
            >
              {loading ? 'Enregistrement...' : 'Enregistrer'}
            </button>
            <button
              type="button"
              className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
              onClick={() => setFormVisible(false)}
            >
              Annuler
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
