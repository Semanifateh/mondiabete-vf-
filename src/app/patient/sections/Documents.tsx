'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Title } from '@/components/ui/title'
import { Upload } from 'lucide-react'

interface Document {
  id: number
  name: string
  type: string
  date: string
  file: File
}

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>([])
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
    }
  }

  const handleUpload = () => {
    if (!selectedFile) return
    const newDoc: Document = {
      id: documents.length + 1,
      name: selectedFile.name,
      type: selectedFile.type.includes('pdf') ? 'PDF' : 'Image',
      date: new Date().toLocaleDateString(),
      file: selectedFile,
    }
    setDocuments([newDoc, ...documents])
    setSelectedFile(null)
  }

  return (
    <div className="p-4 space-y-4 ">
      <h1 className="text-2xl font-bold text-black">Documents</h1>

      <Card>
        <CardContent>
          <div className="flex items-center space-x-4">
            <Input type="file" accept="image/*,.pdf" onChange={handleFileChange} />
            <Button onClick={handleUpload} disabled={!selectedFile}>
              <Upload className="w-4 h-4 mr-2" />
              Ajouter un document
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        {documents.map((doc) => (
          <Card key={doc.id}>
            <CardContent>
              <p className="font-semibold">{doc.name}</p>
              <p className="text-sm text-gray-500">Type : {doc.type}</p>
              <p className="text-sm text-gray-500">Date : {doc.date}</p>

              {doc.type === 'Image' && (
                <img
                  src={URL.createObjectURL(doc.file)}
                  alt={doc.name}
                  className="mt-2 rounded-md max-h-48 object-cover"
                />
              )}
              {doc.type === 'PDF' && (
                <p className="mt-2 text-blue-600 italic">[ Aperçu PDF non affiché ]</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
