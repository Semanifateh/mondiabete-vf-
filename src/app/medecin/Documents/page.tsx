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
  HiCheckCircle,
  HiBeaker,
  HiGlobeAlt,
  HiClipboardList,
  HiShieldCheck
} from "react-icons/hi";

// Types de documents
type DocumentType = "Ordonnance" | "Analyse" | "Radiologie" | "Compte Rendu" | "Certificat";

// Interface pour les documents
interface Document {
  id: string;
  title: string;
  patient: string;
  type: DocumentType;
  date: string;
  size: string;
  tags: string[];
}

// Données fictives de documents
const documents: Document[] = [
  {
    id: "ORD-2023-001",
    title: "Ordonnance antibiotiques",
    patient: "Jean Dupont",
    type: "Ordonnance",
    date: "15/10/2023",
    size: "120 Ko",
    tags: ["Infection", "Amoxicilline"]
  },
  {
    id: "RAD-2023-045",
    title: "Radiographie thorax",
    patient: "Fatima Zahir",
    type: "Radiologie",
    date: "10/10/2023",
    size: "4.2 Mo",
    tags: ["Pneumonie", "Suivi"]
  },
  {
    id: "ANA-2023-178",
    title: "Analyse sanguine complète",
    patient: "Marc Leclerc",
    type: "Analyse",
    date: "08/10/2023",
    size: "890 Ko",
    tags: ["Cholestérol", "Glycémie"]
  },
  {
    id: "CR-2023-022",
    title: "Compte rendu consultation",
    patient: "Sophie Martin",
    type: "Compte Rendu",
    date: "05/10/2023",
    size: "210 Ko",
    tags: ["Suivi", "Prescription"]
  },
  {
    id: "CERT-2023-015",
    title: "Certificat médical",
    patient: "Thomas Bernard",
    type: "Certificat",
    date: "03/10/2023",
    size: "95 Ko",
    tags: ["Arrêt maladie"]
  },
  {
    id: "ANA-2023-179",
    title: "Test COVID-19",
    patient: "Camille Petit",
    type: "Analyse",
    date: "01/10/2023",
    size: "320 Ko",
    tags: ["PCR", "Urgent"]
  },
  {
    id: "ORD-2023-002",
    title: "Ordonnance cardiologie",
    patient: "Émilie Robert",
    type: "Ordonnance",
    date: "28/09/2023",
    size: "150 Ko",
    tags: ["Cardiologie", "Traitement"]
  },
  {
    id: "RAD-2023-046",
    title: "IRM cervicale",
    patient: "Antoine Richard",
    type: "Radiologie",
    date: "25/09/2023",
    size: "12.4 Mo",
    tags: ["Douleur", "Vertèbres"]
  }
];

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
                className={`px-4 py-2 rounded-lg transition-colors ${viewMode === "grid" ? "bg-teal-500 text-white" : "bg-gray-200 hover:bg-gray-300"}`}
                onClick={() => setViewMode("grid")}
              >
                <HiViewGrid className="h-5 w-5" />
              </button>
              
              <button 
                className={`px-4 py-2 rounded-lg transition-colors ${viewMode === "list" ? "bg-teal-500 text-white" : "bg-gray-200 hover:bg-gray-300"}`}
                onClick={() => setViewMode("list")}
              >
                <HiViewList className="h-5 w-5" />
              </button>
              
              <select 
                value={filter}
                onChange={(e) => setFilter(e.target.value as FilterType)}
                className="px-4 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="Tous">Tous les types</option>
                <option value="Ordonnance">Ordonnances</option>
                <option value="Analyse">Analyses</option>
                <option value="Radiologie">Radiologie</option>
                <option value="Compte Rendu">Comptes rendus</option>
                <option value="Certificat">Certificats</option>
              </select>
            </div>
          </div>
        </div>

        {/* Liste des documents - Mode Grille */}
        {viewMode === "grid" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDocuments.map(doc => (
              <div 
                key={doc.id} 
                className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => openDocument(doc)}
              >
                <div className={`p-4 ${getDocumentColor(doc.type)}`}>
                  <div className="flex justify-between items-center">
                    <div className="bg-white bg-opacity-20 p-2 rounded-lg">
                      {getDocumentIcon(doc.type)}
                    </div>
                    <span className="text-xs font-semibold bg-black bg-opacity-20 px-2 py-1 rounded-full text-white">
                      {doc.size}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mt-4 truncate">{doc.title}</h3>
                </div>
                
                <div className="p-4">
                  <div className="flex items-center mb-3">
                    <HiUser className="h-5 w-5 text-gray-500 mr-2" />
                    <span className="font-medium">{doc.patient}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <HiCalendar className="h-4 w-4 mr-2" />
                    {doc.date}
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-medium px-2 py-1 rounded-full bg-teal-100 text-teal-800">
                      {doc.type}
                    </span>
                    {doc.tags.map((tag, idx) => (
                      <span key={idx} className="text-xs font-medium px-2 py-1 rounded-full bg-gray-100 text-gray-800">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Liste des documents - Mode Liste */}
        {viewMode === "list" && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-teal-600 text-white">
                <tr>
                  <th className="py-4 px-6 text-left text-sm font-medium">Document</th>
                  <th className="py-4 px-6 text-left text-sm font-medium">Patient</th>
                  <th className="py-4 px-6 text-left text-sm font-medium">Type</th>
                  <th className="py-4 px-6 text-left text-sm font-medium">Date</th>
                  <th className="py-4 px-6 text-left text-sm font-medium">Taille</th>
                  <th className="py-4 px-6 text-sm font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredDocuments.map(doc => (
                  <tr 
                    key={doc.id}
                    className="hover:bg-teal-50 transition-colors cursor-pointer"
                    onClick={() => openDocument(doc)}
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <div className={`p-2 rounded-lg mr-4 ${getDocumentColor(doc.type)}`}>
                          {getDocumentIcon(doc.type, "text-white")}
                        </div>
                        <div>
                          <div className="font-medium">{doc.title}</div>
                          <div className="text-sm text-gray-500">{doc.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-medium">{doc.patient}</td>
                    <td className="py-4 px-6">
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${getDocumentTagColor(doc.type)}`}>
                        {doc.type}
                      </span>
                    </td>
                    <td className="py-4 px-6">{doc.date}</td>
                    <td className="py-4 px-6">{doc.size}</td>
                    <td className="py-4 px-6 text-center">
                      <button 
                        className="p-2 text-teal-600 hover:bg-teal-100 rounded-lg transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          openDocument(doc);
                        }}
                      >
                        <HiEye className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Message si aucun document */}
        {filteredDocuments.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl shadow-lg">
            <HiDocumentText className="h-16 w-16 mx-auto text-gray-400" />
            <h3 className="text-xl font-medium text-gray-700 mt-4">Aucun document trouvé</h3>
            <p className="text-gray-500 mt-2">Essayez de modifier vos filtres ou ajoutez un nouveau document</p>
          </div>
        )}

        {/* Pagination */}
        <div className="flex justify-between items-center mt-6">
          <div className="text-gray-600">
            Affichage de 1 à {Math.min(filteredDocuments.length, 8)} sur {filteredDocuments.length} documents
          </div>
          <div className="flex space-x-2">
            <button className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors">
              Précédent
            </button>
            <button className="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors">
              Suivant
            </button>
          </div>
        </div>
      </div>

      {/* Modal de visualisation du document */}
      {selectedDocument && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className={`p-6 ${getDocumentColor(selectedDocument.type)}`}>
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold text-white">{selectedDocument.title}</h2>
                  <p className="text-teal-100">{selectedDocument.id}</p>
                </div>
                <button 
                  onClick={closeDocument}
                  className="text-white hover:text-gray-200"
                >
                  <HiX className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 flex-1 overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-gray-50 p-4 rounded-xl">
                  <h3 className="font-medium text-gray-700 mb-2">Informations</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Patient:</span>
                      <span className="font-medium">{selectedDocument.patient}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Type:</span>
                      <span className={`font-medium ${getDocumentTextColor(selectedDocument.type)}`}>
                        {selectedDocument.type}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Date:</span>
                      <span>{selectedDocument.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Taille:</span>
                      <span>{selectedDocument.size}</span>
                    </div>
                  </div>
                </div>
                
                <div className="md:col-span-2 bg-gray-50 p-4 rounded-xl">
                  <h3 className="font-medium text-gray-700 mb-2">Aperçu</h3>
                  <div className="flex items-center justify-center h-64 bg-white border-2 border-dashed border-gray-300 rounded-lg">
                    {selectedDocument.type === "Radiologie" ? (
                      <div className="text-center">
                        <Image 
                          src="/xray-placeholder.jpg"
                          alt="Aperçu radiologie"
                          width={200}
                          height={200}
                          className="mx-auto"
                        />
                        <p className="mt-2 text-gray-500">Radiographie médicale</p>
                      </div>
                    ) : (
                      <div className="text-center p-4">
                        <HiDocumentText className="h-16 w-16 mx-auto text-gray-400" />
                        <p className="mt-2 text-gray-500">Aperçu du document non disponible</p>
                        <p className="text-sm text-gray-400">Téléchargez le document pour le consulter</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="font-medium text-gray-700 mb-2">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedDocument.tags.map((tag, idx) => (
                    <span key={idx} className="text-xs font-medium px-3 py-1.5 rounded-full bg-gray-100 text-gray-800">
                      {tag}
                    </span>
                  ))}
                  <button className="text-xs font-medium px-3 py-1.5 rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200 flex items-center">
                    <HiPlus className="h-4 w-4 mr-1" />
                    Ajouter un tag
                  </button>
                </div>
              </div>
              
              <div className="flex justify-end gap-3">
                <button 
                  className="px-5 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors flex items-center"
                  onClick={closeDocument}
                >
                  Fermer
                </button>
                <button 
                  className="px-5 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors flex items-center"
                  onClick={downloadDocument}
                >
                  <HiDownload className="h-5 w-5 mr-2" />
                  Télécharger
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Fonction utilitaire pour obtenir l'icône d'un type de document
function getDocumentIcon(type: DocumentType, colorClass: string = "text-teal-600") {
  switch (type) {
    case "Ordonnance":
      return <HiDocumentText className={`h-6 w-6 ${colorClass}`} />;
    case "Analyse":
      return <HiBeaker className={`h-6 w-6 ${colorClass}`} />;
    case "Radiologie":
      return <HiGlobeAlt className={`h-6 w-6 ${colorClass}`} />;
    case "Compte Rendu":
      return <HiClipboardList className={`h-6 w-6 ${colorClass}`} />;
    case "Certificat":
      return <HiShieldCheck className={`h-6 w-6 ${colorClass}`} />;
    default:
      return <HiDocumentText className={`h-6 w-6 ${colorClass}`} />;
  }
}

// Fonction utilitaire pour obtenir la couleur d'un type de document
function getDocumentColor(type: DocumentType): string {
  switch (type) {
    case "Ordonnance": return "bg-blue-600";
    case "Analyse": return "bg-purple-600";
    case "Radiologie": return "bg-indigo-600";
    case "Compte Rendu": return "bg-teal-600";
    case "Certificat": return "bg-amber-600";
    default: return "bg-gray-600";
  }
}

// Fonction utilitaire pour obtenir la couleur du tag
function getDocumentTagColor(type: DocumentType): string {
  switch (type) {
    case "Ordonnance": return "bg-blue-100 text-blue-800";
    case "Analyse": return "bg-purple-100 text-purple-800";
    case "Radiologie": return "bg-indigo-100 text-indigo-800";
    case "Compte Rendu": return "bg-teal-100 text-teal-800";
    case "Certificat": return "bg-amber-100 text-amber-800";
    default: return "bg-gray-100 text-gray-800";
  }
}

// Fonction utilitaire pour obtenir la couleur du texte
function getDocumentTextColor(type: DocumentType): string {
  switch (type) {
    case "Ordonnance": return "text-blue-600";
    case "Analyse": return "text-purple-600";
    case "Radiologie": return "text-indigo-600";
    case "Compte Rendu": return "text-teal-600";
    case "Certificat": return "text-amber-600";
    default: return "text-gray-600";
  }
}
