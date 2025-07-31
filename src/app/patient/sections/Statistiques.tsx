'use client'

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

const data = [
  { date: '01/07', glycemie: 110, tension: 12.5 },
  { date: '02/07', glycemie: 130, tension: 13 },
  { date: '03/07', glycemie: 120, tension: 12 },
  { date: '04/07', glycemie: 125, tension: 13.2 },
  { date: '05/07', glycemie: 115, tension: 12.8 },
]

export default function StatistiquesPage() {
  return (
    <div className="p-6 space-y-8 text-black">
      <Title>Statistiques de suivi</Title>

      {/* Graphique Glycémie */}
      <Card>
        <CardContent>
          <h2 className="text-lg font-semibold mb-4 text-white">Évolution de la glycémie</h2>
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
          <h2 className="text-lg font-semibold mb-4 text-white">Évolution de la tension</h2>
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
