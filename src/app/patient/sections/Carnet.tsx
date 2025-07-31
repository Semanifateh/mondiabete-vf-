'use client'

import { useState } from 'react'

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
  const [form, setForm] = useState<FormState>({ glycémie: '', tension: '', remarques: '' })

  const handleClick = (repas: Repas, moment: Moment) => {
    setRepasActuel(repas)
    setMomentActuel(moment)
    setFormVisible(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log({ repasActuel, momentActuel, ...form }) // à remplacer plus tard par une vraie sauvegarde
    setFormVisible(false)
    setForm({ glycémie: '', tension: '', remarques: '' })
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
        <form onSubmit={handleSubmit} className="bg-gray-400 p-4 rounded shadow-md w-full max-w-md">
          <h4 className="text-lg font-bold mb-2">
            {repasActuel} – {momentActuel}
          </h4>
          <div className="mb-2">
            <label className="block font-medium">Glycémie</label>
            <input
              type="text"
              name="glycémie"
              value={form.glycémie}
              onChange={handleChange}
              className="w-full border rounded p-2"
              required
            />
          </div>
          <div className="mb-2">
            <label className="block font-medium">Tension</label>
            <input
              type="text"
              name="tension"
              value={form.tension}
              onChange={handleChange}
              className="w-full border rounded p-2"
              required
            />
          </div>
          <div className="mb-2">
            <label className="block font-medium">Remarques</label>
            <textarea
              name="remarques"
              value={form.remarques}
              onChange={handleChange}
              className="w-full border rounded p-2"
            />
          </div>
          <div className="flex justify-between">
            <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
              Enregistrer
            </button>
            <button type="button" className="px-4 py-2 bg-gray-400 text-white rounded" onClick={() => setFormVisible(false)}>
              Annuler
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
