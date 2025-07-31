"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  HiDocumentText,
  HiPlus,
  HiRefresh,
  HiSearch,
  HiViewGrid,
  HiViewList,
  HiUser,
  HiCalendar,
  HiEye,
  HiDownload,
  HiX,
  HiBeaker,
  HiGlobeAlt,
  HiClipboardList,
  HiShieldCheck
} from "react-icons/hi";

import { documents, Document, DocumentType } from "./fakedocuments";

// Types de filtre
type FilterType = DocumentType | "Tous";

export default function DocumentsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<FilterType>("Tous");
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isUploading, setIsUploading] = useState(false);

  // Filtrer les documents
  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = 
      doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filter === "Tous" || doc.type === filter;
    
    return matchesSearch && matchesFilter;
  });

  // Ouvrir la vue détaillée d'un document
  const openDocument = (doc: Document) => {
    setSelectedDocument(doc);
  };

  // Fermer la vue détaillée
  const closeDocument = () => {
    setSelectedDocument(null);
  };

  // Simuler le téléchargement d'un document
  const downloadDocument = () => {
    alert(`Téléchargement de ${selectedDocument?.title} en cours...`);
  };

  // Simuler l'ajout d'un document
  const handleUpload = () => {
    setIsUploading(true);
    // Simulation du processus d'upload
    setTimeout(() => {
      alert("Document ajouté avec succès !");
      setIsUploading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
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
          
          <button 
            onClick={handleUpload}
            disabled={isUploading}
            className="flex items-center bg-teal-600 hover:bg-teal-700 text-white py-3 px-5 rounded-lg transition-colors disabled:opacity-50"
          >
            {isUploading ? (
              <>
                <HiRefresh className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                En cours...
              </>
            ) : (
              <>
                <HiPlus className="h-5 w-5 mr-2" />
                Ajouter un document
              </>
            )}
          </button>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl shadow-md border border-teal-100">
            <div className="text-sm text-gray-500">Documents</div>
            <div className="text-2xl font-bold text-teal-700">{documents.length}</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md border border-teal-100">
            <div className="text-sm text-gray-500">Ordonnances</div>
            <div className="text-2xl font-bold text-blue-600">{documents.filter(d => d.type === "Ordonnance").length}</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md border border-teal-100">
            <div className="text-sm text-gray-500">Analyses</div>
            <div className="text-2xl font-bold text-purple-600">{documents.filter(d => d.type === "Analyse").length}</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md border border-teal-100">
            <div className="text-sm text-gray-500">Espace utilisé</div>
            <div className="text-2xl font-bold text-gray-700">24.8 Mo</div>
          </div>
        </div>

        {/* Barre de filtres */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="relative w-full md:w-80">
              <input
                type="text"
                placeholder="Rechercher un document..."
                className="w-full py-3 px-4 pl-12 rounded-lg border border-gray-300 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <HiSearch className="h-6 w-6 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
            
            <div className="flex flex-wrap gap-3">
              <button 
                className={`px-4 py-2 rounded-lg transition-colors ${filter === "Tous" ? "bg-teal-600 text-white" : "bg-gray-100 text-gray-700"}`}
                onClick={() => setFilter("Tous")}
              >
                Tous
              </button>
              {["Ordonnance", "Analyse", "Radiologie", "Compte Rendu", "Certificat"].map(type => (
                <button
                  key={type}
                  className={`px-4 py-2 rounded-lg transition-colors ${filter === type ? "bg-teal-600 text-white" : "bg-gray-100 text-gray-700"}`}
                  onClick={() => setFilter(type as DocumentType)}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button
                className={`p-2 rounded-lg ${viewMode === "grid" ? "bg-teal-600 text-white" : "bg-gray-100 text-gray-700"}`}
                onClick={() => setViewMode("grid")}
                aria-label="Vue en grille"
              >
                <HiViewGrid className="h-6 w-6" />
              </button>
              <button
                className={`p-2 rounded-lg ${viewMode === "list" ? "bg-teal-600 text-white" : "bg-gray-100 text-gray-700"}`}
                onClick={() => setViewMode("list")}
                aria-label="Vue en liste"
              >
                <HiViewList className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Liste / grille des documents */}
        <div>
          {filteredDocuments.length === 0 ? (
            <p className="text-center text-gray-500">Aucun document trouvé.</p>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-white rounded-lg shadow-md p-4 cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => openDocument(doc)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === "Enter") openDocument(doc); }}
                >
                  <div className="flex items-center mb-3">
                    <HiDocumentText className="text-teal-600 h-8 w-8 mr-3" />
                    <h3 className="font-semibold text-lg truncate">{doc.title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm">Patient : {doc.patient}</p>
                  <p className="text-gray-600 text-sm">Type : {doc.type}</p>
                  <p className="text-gray-600 text-sm">Date : {doc.date}</p>
                  <p className="text-gray-600 text-sm">Taille : {doc.size}</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {doc.tags.map(tag => (
                      <span
                        key={tag}
                        className="bg-teal-100 text-teal-800 px-2 py-1 rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // Vue en liste
            <table className="w-full text-left table-auto border-collapse border border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-teal-600 text-white">
                <tr>
                  <th className="p-3">Titre</th>
                  <th className="p-3">Patient</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Taille</th>
                  <th className="p-3">Tags</th>
                </tr>
              </thead>
              <tbody>
                {filteredDocuments.map(doc => (
                  <tr
                    key={doc.id}
                    className="border-b border-gray-200 cursor-pointer hover:bg-teal-50"
                    onClick={() => openDocument(doc)}
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === "Enter") openDocument(doc); }}
                  >
                    <td className="p-3 font-semibold">{doc.title}</td>
                    <td className="p-3">{doc.patient}</td>
                    <td className="p-3">{doc.type}</td>
                    <td className="p-3">{doc.date}</td>
                    <td className="p-3">{doc.size}</td>
                    <td className="p-3">
                      {doc.tags.map(tag => (
                        <span
                          key={tag}
                          className="bg-teal-100 text-teal-800 px-2 py-1 rounded-full text-xs font-medium mr-1"
                        >
                          {tag}
                        </span>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Détail du document en modal */}
        {selectedDocument && (
          <div
            className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-4 z-50"
            onClick={closeDocument}
          >
            <div
              className="bg-white rounded-lg max-w-lg w-full p-6 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeDocument}
                className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
                aria-label="Fermer"
              >
                <HiX className="h-6 w-6" />
              </button>
              <h2 className="text-2xl font-bold mb-2">{selectedDocument.title}</h2>
              <p className="mb-1"><strong>Patient :</strong> {selectedDocument.patient}</p>
              <p className="mb-1"><strong>Type :</strong> {selectedDocument.type}</p>
              <p className="mb-1"><strong>Date :</strong> {selectedDocument.date}</p>
              <p className="mb-3"><strong>Taille :</strong> {selectedDocument.size}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedDocument.tags.map(tag => (
                  <span
                    key={tag}
                    className="bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={downloadDocument}
                  className="flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition"
                >
                  <HiDownload className="h-5 w-5" />
                  Télécharger
                </button>
                <button
                  onClick={closeDocument}
                  className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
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

