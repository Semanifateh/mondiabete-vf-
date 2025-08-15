/* ***********************************************************
# Nom ........ : Page.tsx
# Description : Page d'affichage détaillée d'un patient
#               pour l'interface médecin (MonDiabète).
#               Récupère les données du patient et ses relevés
#               de glycémie/tension, puis affiche statistiques,
#               graphiques et tableau interactif.
# Auteur ..... : Semani Fateh
# Version .... : V0.1 du 15/08/2025
# Licence .... : Réalisé dans le cadre du projet universitaire
#                "MonDiabète" (cours Réalisation de programme)
# Langage .... : TypeScript (React/Next.js)
*********************************************************** */




'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { Users, Frown, ChevronLeft } from 'lucide-react';
import { fetchPatientById, fetchGlycemias, Patient, Glycemia } from '../../../../lib/api';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
// composant principal
export default function PatientPage() {
  const router = useRouter();
  const params = useParams();
  const rawId = params?.id;
  const id = rawId ? parseInt(rawId, 10) : NaN;
// États pour stocker les données
  const [patient, setPatient] = useState<Patient | null>(null);
  const [glycemias, setGlycemias] = useState<Glycemia[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
// Chargement des données patient + glycémies
  useEffect(() => {
  // Si ID invalide, on arrête
    if (isNaN(id)) {
      setError('Identifiant de patient invalide');
      setLoading(false);
      return;
    }

    const load = async () => {
      setLoading(true);
      try {
  // Récupération des données patient et glycémies en parallèle
        const [p, g] = await Promise.all([fetchPatientById(id), fetchGlycemias(id)]);
        setPatient(p);
// Tri des glycémies du plus récent au plus ancien
        const sortedDesc = [...g].sort((a, b) => {
          const da = a.timestamp ? new Date(a.timestamp).getTime() : 0;
          const db = b.timestamp ? new Date(b.timestamp).getTime() : 0;
          return db - da;
        });

        setGlycemias(sortedDesc);
        setError(null);
      } catch (err: any) {
        console.error('Erreur chargement patient/glycemias:', err);
        setError(err?.message || 'Erreur lors du chargement');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);
// Formateur de date robuste
  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'N/A';
      return date.toLocaleString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return 'N/A';
    }
  };
// Calcul de la glycémie moyenne
  const averageValue = (() => {
    if (glycemias.length === 0) return null;
    const validValues = glycemias.filter(g => g.value !== undefined && !isNaN(g.value)).map(g => g.value);
    if (validValues.length === 0) return null;
    const total = validValues.reduce((acc, val) => acc + val, 0);
    return +(total / validValues.length).toFixed(1);
  })();

  // seuils demandés pour le tableau
  const TABLE_LOW = 0.6;   // si < 0.6 -> rouge
  const TABLE_HIGH = 1.6;  // si > 1.6 -> bleu

  // helper robuste pour extraire systolique/diastolique depuis une string ou un objet
  const parseTension = (t: any): { sys: number | null; dia: number | null } => {
    if (t === null || t === undefined) return { sys: null, dia: null };
    if (typeof t === 'object') {
      const sys = t.sys ?? t.systolic ?? t.syst ?? null;
      const dia = t.dia ?? t.diastolic ?? t.diast ?? null;
      return {
        sys: sys != null ? Number(sys) : null,
        dia: dia != null ? Number(dia) : null,
      };
    }
    const s = String(t).trim();
    const match = s.match(/(\d{2,3})\D+(\d{2,3})/);
    if (match) {
      const sys = Number(match[1]);
      const dia = Number(match[2]);
      return { sys: Number.isFinite(sys) ? sys : null, dia: Number.isFinite(dia) ? dia : null };
    }
    const single = s.match(/(\d{2,3})/);
    if (single) {
      const sysOnly = Number(single[1]);
      return { sys: Number.isFinite(sysOnly) ? sysOnly : null, dia: null };
    }
    return { sys: null, dia: null };
  };

  // Préparer les données pour les graphiques — ascendant (ancien -> récent)
  const chartData = [...glycemias]
    .slice()
    .reverse()
    .map(g => {
      const { sys, dia } = parseTension(g.tension);
      return {
        date: g.timestamp ? new Date(g.timestamp).toLocaleDateString('fr-FR') : 'N/A',
        datetime: g.timestamp ?? null,
        glycemia: typeof g.value === 'number' && !isNaN(g.value) ? g.value : null,
        tensionSys: sys,
        tensionDia: dia,
      };
    });

  // utilitaire: classe CSS pour la valeur glycémie du tableau
  const glyClassForTable = (raw: any) => {
    if (raw === null || raw === undefined || raw === '') return 'text-gray-500';
    const n = typeof raw === 'number' ? raw : parseFloat(String(raw).replace(',', '.'));
    if (isNaN(n)) return 'text-gray-500';
    if (n < TABLE_LOW) return 'text-red-600 font-semibold';
    if (n > TABLE_HIGH) return 'text-blue-600 font-semibold';
    // valeur normale -> vert
    return 'text-green-600 font-medium';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-teal-50">
        <p className="text-xl text-teal-700 animate-pulse">Chargement du patient...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button onClick={() => router.back()} className="p-2 rounded-md bg-white/60 hover:bg-white border shadow-sm" aria-label="Retour">
              <ChevronLeft className="h-6 w-6 text-teal-700" />
            </button>
            <div className="bg-teal-600 p-3 rounded-lg mr-4">
              <Users className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-teal-800">{patient ? `${patient.last_name} ${patient.first_name}` : 'Patient'}</h1>
              <div className="text-sm text-gray-600">NSS: {patient?.nss ?? 'N/A'}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/medecin/patients" className="text-sm bg-white px-4 py-2 rounded-lg shadow-sm border hover:bg-gray-50">
              Retour à la liste
            </Link>
          </div>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-center">
            <Frown className="h-5 w-5 mr-2" />
            {error}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl shadow-md border border-teal-100">
            <div className="text-sm text-gray-500">Total lectures</div>
            <div className="text-2xl font-bold text-teal-700">{glycemias.length}</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md border border-teal-100">
            <div className="text-sm text-gray-500">Moyenne glycémique</div>
            <div className="text-2xl font-bold text-teal-700">{averageValue ?? 'N/A'} mmol/L</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md border border-teal-100">
            <div className="text-sm text-gray-500">Dernière lecture</div>
            <div className="text-2xl font-bold text-teal-700">
              {glycemias.length > 0 && glycemias[0].timestamp ? formatDate(glycemias[0].timestamp) : 'N/A'}
            </div>
          </div>
        </div>

        {/* Graphes (inchangés sauf couleur de la ligne glycémie pour cohérence) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white p-4 rounded-xl shadow-md border border-teal-100">
            <h2 className="text-teal-700 font-bold mb-2">Glycémie (mmol/L)</h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis domain={['auto', 'auto']} />
                <Tooltip />
                <Legend />
                <ReferenceLine y={TABLE_LOW} stroke="#ef4444" strokeDasharray="3 3" label={{ value: `Bas (${TABLE_LOW})`, position: 'left', fill: '#ef4444' }} />
                <ReferenceLine y={TABLE_HIGH} stroke="#3b82f6" strokeDasharray="3 3" label={{ value: `Haut (${TABLE_HIGH})`, position: 'left', fill: '#3b82f6' }} />
                <Line type="monotone" dataKey="glycemia" name="Glycémie" stroke="#16a34a" dot />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-md border border-teal-100">
            <h2 className="text-teal-700 font-bold mb-2">Tension (mmHg)</h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis domain={['auto', 'auto']} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="tensionSys" name="Systolique" stroke="#f97316" dot />
                <Line type="monotone" dataKey="tensionDia" name="Diastolique" stroke="#60a5fa" dot />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Table : cellule glycémie colorée selon seuils */}
        <div className="bg-white rounded-xl shadow-lg overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-teal-600 text-white">
              <tr>
                <th className="py-4 px-6 text-left text-sm font-medium">Date</th>
                <th className="py-4 px-6 text-left text-sm font-medium">Repas</th>
                <th className="py-4 px-6 text-left text-sm font-medium">Moment</th>
                <th className="py-4 px-6 text-left text-sm font-medium">Glycémie (mmol/L)</th>
                <th className="py-4 px-6 text-left text-sm font-medium">Tension</th>
                <th className="py-4 px-6 text-left text-sm font-medium">Remarques</th>
                <th className="py-4 px-6 text-sm font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {glycemias.map((g) => {
                const cls = glyClassForTable(g.value);
                // formatage propre : 1 décimale si number, sinon affichage brut
                const displayValue =
                  g.value === null || g.value === undefined || g.value === ''
                    ? 'N/A'
                    : (typeof g.value === 'number' ? g.value.toFixed(1) : String(g.value));
                return (
                  <tr key={g.id} className="hover:bg-gray-50">
                    <td className="py-3 px-6">{formatDate(g.timestamp)}</td>
                    <td className="py-3 px-6">{g.meal ?? 'N/A'}</td>
                    <td className="py-3 px-6">{g.before_meal === null || g.before_meal === undefined ? 'N/A' : (g.before_meal ? 'Avant' : 'Après')}</td>
                    <td className={`py-3 px-6 ${cls}`}>{displayValue}</td>
                    <td className="py-3 px-6">{g.tension ?? 'N/A'}</td>
                    <td className="py-3 px-6">{g.remarks ?? '-'}</td>
                    <td className="py-3 px-6 text-right">
                      <button className="text-sm text-teal-700 hover:underline">Détail</button>
                    </td>
                  </tr>
                );
              })}
              {glycemias.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-6 text-gray-500">Aucune donnée disponible</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

