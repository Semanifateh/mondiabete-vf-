'use client'

import { useEffect, useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  ResponsiveContainer,
} from 'recharts'
import { Card, CardContent } from "@/components/ui/card"
import { Title } from "@/components/ui/title"
import { fetchWithAuth } from '@/lib/api'
import { format, parseISO } from 'date-fns'
import { fr } from 'date-fns/locale'

type StatData = {
  date: string
  glycemie: number
  tension?: number
}

export default function StatistiquesPage() {
  const [data, setData] = useState<StatData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const chargerStats = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetchWithAuth('/glycemias')
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}))
          throw new Error(errData.detail || 'Erreur lors du chargement')
        }
        const rawData = await res.json()

        const mapped: StatData[] = rawData.map((item: any) => ({
          date: format(parseISO(item.timestamp), 'dd/MM', { locale: fr }),
          glycemie: Number(item.value),
          tension: item.tension ? Number(item.tension) : undefined,
        }))

        setData(mapped)
      } catch (err: any) {
        setError(err.message || 'Erreur de chargement')
      } finally {
        setLoading(false)
      }
    }

    chargerStats()
  }, [])

  if (loading) {
    return <p className="text-black text-center p-4">Chargement des statistiques...</p>
  }

  if (error) {
    return <p className="text-red-600 text-center p-4">{error}</p>
  }

  return (
    <div className="p-6 space-y-8 text-black">
      <Title>Statistiques de suivi</Title>

      {/* Graphique Glycémie */}
      <Card>
        <CardContent>
          <h2 className="text-lg font-semibold mb-4 text-black">Évolution de la glycémie</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="glycemie" stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Graphique Tension */}
      <Card>
        <CardContent>
          <h2 className="text-lg font-semibold mb-4 text-black">Évolution de la tension</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="tension" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}

