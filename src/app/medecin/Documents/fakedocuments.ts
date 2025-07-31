// Types de documents
export type DocumentType = "Ordonnance" | "Analyse" | "Radiologie" | "Compte Rendu" | "Certificat";

// Interface pour les documents
export interface Document {
  id: string;
  title: string;
  patient: string;
  type: DocumentType;
  date: string;
  size: string;
  tags: string[];
}

// Données fictives de documents exportées
export const documents: Document[] = [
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
  },
  {
   id: "ORD-2023-006",
    title: "Ordonnance cardiologie",
    patient: "fateh semani",
    type: "Ordonnance",
    date: "31/07/2025",
    size: "150 Ko",
    tags: ["Cardiologie", "Traitement"]
    }
];

