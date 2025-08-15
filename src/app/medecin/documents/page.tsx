/* ***********************************************************
# Nom ........ : Page.tsx
# Description : Page de gestion des documents médicaux (upload,
#               téléchargement, recherche, filtrage par patient et type)
# Auteur ..... : Semani Fateh
# Version .... : V0.1 du 15/08/2025
# Licence .... : Réalisé dans le cadre du projet MonDiabète
# Langage .... : TypeScript (React / Next.js)
*********************************************************** */
'use client';

import React, { useEffect, useState } from "react";
import {
  HiDocumentText,
  HiPlus,
  HiRefresh,
  HiSearch,
  HiViewGrid,
  HiViewList,
  HiX,
  HiDownload,
} from "react-icons/hi";
import {
  fetchDocuments,   // API : Récupère les documents d'un patient
  downloadDocument as apiDownloadDocument,   // API : Télécharge un document
  uploadDocument,  // API : Upload un document
  Document as ApiDocument, // Type TypeScript représentant un document
  DocumentType, // Enum TypeScript : type de document
  fetchMyPatients,// API : Récupère les patients du médecin
  Patient, // Type TypeScript représentant un patient
} from "../../../lib/api";

  // -------------------------
  // États de la page
  // -------------------------


export default function DocumentsPage() {
  const [documents, setDocuments] = useState<ApiDocument[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDocument, setSelectedDocument] = useState<ApiDocument | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isUploading, setIsUploading] = useState(false);
  const [fileToUpload, setFileToUpload] = useState<File | null>(null);

  const [patients, setPatients] = useState<Patient[]>([]);
  const [patientId, setPatientId] = useState<string | null>(null);
  const [typeDoc, setTypeDoc] = useState<DocumentType>(DocumentType.ordonnances);
  // Chargement initial : récupérer les patients
  useEffect(() => {
    const loadPatients = async () => {
      try {
        const pats = await fetchMyPatients(); // Appel API
        setPatients(pats);
        // Par défaut : sélectionner le premier patient si aucun n'est choisi
        if (!patientId && pats.length > 0) {
          setPatientId(String(pats[0].id));
        }
      } catch (e) {
        console.error('Erreur chargement patients:', e);
      }
    };
    loadPatients();
  }, []);
// Charger les documents d'un patient
  async function loadDocuments(pid?: number) {
    const idToUse = pid ?? (patientId ? parseInt(patientId, 10) : NaN);
    if (isNaN(idToUse)) {
      setDocuments([]);
      return;
    }
    try {
      const docs = await fetchDocuments(idToUse);
      setDocuments(docs);
    } catch (e) {
      console.error('Erreur chargement documents :', e);
      setDocuments([]);
      alert('Erreur chargement documents : ' + String(e));
    }
  }
// Quand le patient change → recharger ses documents
  useEffect(() => {
    if (patientId) loadDocuments(parseInt(patientId, 10));
    setSearchTerm("");
  }, [patientId]);
// Filtrage et tri des documents
  const filteredDocuments = documents
    .filter((doc) => {
      const term = searchTerm.toLowerCase().trim();
      if (!term) return true;
      return (
        doc.original_filename.toLowerCase().includes(term) ||
        doc.type.toLowerCase().includes(term)
      );
    })
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
// Télécharger un document
  const handleDownload = async (doc?: ApiDocument) => {
    const target = doc ?? selectedDocument;
    if (!target) return;
    try {
      const blob = await apiDownloadDocument(target.id);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = target.original_filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (e) {
      alert("Erreur téléchargement : " + e);
    }
  };
// Upload d'un document
  const handleUpload = async () => {
    if (!fileToUpload) {
      alert("Veuillez sélectionner un fichier.");
      return;
    }
    if (!patientId) {
      alert("Sélectionne un patient pour uploader.");
      return;
    }
    setIsUploading(true);

    try {
      await uploadDocument(fileToUpload, typeDoc, parseInt(patientId, 10));
      setFileToUpload(null);
      await loadDocuments(parseInt(patientId, 10));
      alert("Document uploadé avec succès !");
    } catch (e) {
      alert("Erreur upload : " + e);
    } finally {
      setIsUploading(false);
    }
  };
// Formater l'affichage du type de document
  const formatType = (type: DocumentType) => {
    switch (type) {
      case DocumentType.ordonnances: return "Ordonnances";
      case DocumentType.analyses: return "Analyses";
      case DocumentType.radiographies: return "Radios";
      case DocumentType.autres: return "Autres";
      default: return String(type);
    }
  };
// Rendu de la page
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div className="flex items-center">
            <div className="bg-teal-600 p-3 rounded-lg mr-4">
              <HiDocumentText className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-teal-800">Documents Médicaux</h1>
              <p className="text-gray-600">Gestion des documents patients et médicaux</p>
            </div>
          </div>

          <div className="flex gap-2 items-center">
            <select
              className="py-2 px-3 rounded border border-gray-300"
              value={typeDoc}
              onChange={(e) => setTypeDoc(e.target.value as DocumentType)}
            >
              <option value={DocumentType.ordonnances}>Ordonnances</option>
              <option value={DocumentType.analyses}>Analyses</option>
              <option value={DocumentType.radiographies}>Radios</option>
              <option value={DocumentType.autres}>Autres</option>
            </select>

            {/* Bouton "Parcourir" */}
            <input
              type="file"
              id="fileInput"
              className="hidden"
              onChange={(e) => {
                if (e.target.files) setFileToUpload(e.target.files[0]);
              }}
              disabled={isUploading}
            />
            <label
              htmlFor="fileInput"
              className="cursor-pointer bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 px-5 rounded-lg transition-colors"
            >
              Parcourir
            </label>

            {/* Nom du fichier choisi */}
            {fileToUpload && (
              <span className="text-sm text-gray-700 truncate max-w-[150px]">
                {fileToUpload.name}
              </span>
            )}

            <button
              onClick={handleUpload}
              disabled={isUploading || !fileToUpload}
              className="flex items-center bg-teal-600 hover:bg-teal-700 text-white py-3 px-5 rounded-lg transition-colors disabled:opacity-50"
            >
              {isUploading ? (
                <>
                  <HiRefresh className="animate-spin -ml-1 mr-3 h-5 w-5" />
                  Upload en cours...
                </>
              ) : (
                <>
                  <HiPlus className="mr-2 h-5 w-5" />
                  Ajouter
                </>
              )}
            </button>
          </div>
        </div>

        {/* Patient selector */}
        <div className="flex items-center gap-4 mb-4 flex-wrap">
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-600 mr-2">Sélection patient :</label>
            <select
              className="py-2 px-3 rounded border border-gray-300"
              value={patientId ?? ""}
              onChange={(e) => setPatientId(e.target.value || null)}
            >
              <option value="">— Sélectionne un patient —</option>
              {patients.map((p) => (
                <option key={p.id} value={String(p.id)}>
                  {p.last_name ?? ""} {p.first_name ?? ""} (#{p.id})
                </option>
              ))}
            </select>
          </div>

          <div className="ml-auto flex gap-2">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded ${viewMode === "grid" ? "bg-teal-600 text-white" : "hover:bg-gray-100"}`}
            >
              <HiViewGrid className="w-6 h-6" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded ${viewMode === "list" ? "bg-teal-600 text-white" : "hover:bg-gray-100"}`}
            >
              <HiViewList className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="flex flex-wrap gap-4 mb-4 items-center">
          <div className="flex items-center flex-1 max-w-md">
            <HiSearch className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Rechercher..."
              className="w-full p-2 rounded border border-gray-300"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="ml-2 text-gray-500 hover:text-gray-700"
              >
                <HiX />
              </button>
            )}
          </div>
        </div>

        {/* Documents display */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {filteredDocuments.map((doc) => (
              <button
                key={doc.id}
                onClick={() => setSelectedDocument(doc)}
                className="border border-gray-300 p-3 rounded-lg text-left hover:shadow-md transition"
              >
                <div className="flex items-center space-x-2 mb-2">
                  <HiDocumentText className="w-6 h-6 text-teal-600" />
                  <span className="truncate">{doc.original_filename}</span>
                </div>
                <div className="text-xs text-gray-500">
                  Type: {formatType(doc.type as DocumentType)}
                </div>
                <div className="text-xs text-gray-500">
                  Ajouté: {new Date(doc.created_at).toLocaleDateString()}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr>
                <th className="border border-gray-300 px-3 py-1 text-left">Nom</th>
                <th className="border border-gray-300 px-3 py-1 text-left">Type</th>
                <th className="border border-gray-300 px-3 py-1 text-left">Ajouté</th>
              </tr>
            </thead>
            <tbody>
              {filteredDocuments.map((doc) => (
                <tr
                  key={doc.id}
                  onClick={() => setSelectedDocument(doc)}
                  className="hover:bg-gray-100 cursor-pointer"
                >
                  <td className="border border-gray-300 px-3 py-1 truncate max-w-xs">{doc.original_filename}</td>
                  <td className="border border-gray-300 px-3 py-1">
                    {formatType(doc.type as DocumentType)}
                  </td>
                  <td className="border border-gray-300 px-3 py-1">
                    {new Date(doc.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Modal */}
        {selectedDocument && (
          <div
            className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-4 z-50"
            onClick={() => setSelectedDocument(null)}
          >
            <div
              className="bg-white rounded-lg p-6 max-w-lg w-full relative"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-xl font-bold mb-2">{selectedDocument.original_filename}</h2>
              <p>Type: {formatType(selectedDocument.type as DocumentType)}</p>
              <p>Ajouté: {new Date(selectedDocument.created_at).toLocaleString()}</p>
              <div className="mt-4 flex gap-4 justify-end">
                <button
                  onClick={() => handleDownload(selectedDocument)}
                  className="flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded"
                >
                  <HiDownload /> Télécharger
                </button>
                <button
                  onClick={() => setSelectedDocument(null)}
                  className="bg-gray-300 px-4 py-2 rounded"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

