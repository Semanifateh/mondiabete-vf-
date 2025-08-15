'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Title } from '@/components/ui/title'
import { fetchWithAuth } from '@/lib/api'

interface Document {
  id: number
  original_filename: string
  document_type: 'radiographies' | 'ordonnances' | 'analyses' | 'autres'
  created_at: string
}

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchDocuments = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetchWithAuth('/documents')
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}))
          throw new Error(errData.detail || 'Erreur lors du chargement des documents')
        }
        const data: Document[] = await res.json()
        setDocuments(data)
      } catch (err: any) {
        setError(err.message || 'Erreur de chargement')
      } finally {
        setLoading(false)
      }
    }

    fetchDocuments()
  }, [])

  return (
    <div className="p-4 space-y-4">
      <Title>Documents</Title>

      {loading && <p className="text-black">Chargement des documents...</p>}
      {error && <p className="text-red-600">{error}</p>}

      <div className="grid md:grid-cols-2 gap-4">
        {documents.map((doc) => (
          <Card key={doc.id}>
            <CardContent>
              <p className="font-semibold">{doc.original_filename}</p>
              <p className="text-sm text-gray-500">Type : {doc.document_type}</p>
              <p className="text-sm text-gray-500">Date : {new Date(doc.created_at).toLocaleDateString()}</p>

              <a
                href={`/documents/${doc.id}/download`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-blue-600 italic underline"
              >
                Télécharger
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

