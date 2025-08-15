/* ***********************************************************
# Nom ........ : api.ts
# Description : Fichier utilitaire pour interagir avec l'API backend
# Auteur ..... : Semani Fateh
# Version .... : V0.1 du 15/08/2025
# Licence .... : Réalisé dans le cadre du cours
#                Réalisation de programme
# Langage .... : TypeScript (Next.js / Frontend)
*********************************************************** */

// URL de base de l'API, récupérée depuis les variables d'environnement ou localhost par défaut
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

import { refreshToken } from './auth';


// ===========================
// Interfaces TypeScript
// ===========================


// Représente un patient
export interface Patient {
  id: number;
  first_name: string;
  last_name: string;
  date_de_naissance?: string | null;
  nss?: string | null;
}
// Représente un utilisateur (client ou médecin)

export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  role: 'client' | 'doctor';
  doctor_code?: string;
}
// Représente une glycémie

export interface Glycemia {
  id: number;
  value: number;
  meal?: string;
  before_meal?: boolean;
  tension?: string;
  remarks?: string;
  timestamp?: string;
  client_id?: number;
}
// Représente un document médical

export interface Document {
  id: number;
  original_filename: string;
  created_at: string;
  content_type: string;
  type: string;
}

// Interface pour les messages
export interface Message {
  id: number;
  sender: User;
  receiver: User;
  content: string;
  edited: boolean;
  read: boolean;
  timestamp: string;
}

export enum DocumentType {
  radiographies = 'radiographies',
  ordonnances = 'ordonnances',
  analyses = 'analyses',
  autres = 'autres',
}

// --- Helpers pour token et fetch ---
async function tryRefreshAndRetry(path: string, options: RequestInit, refresh: string) {
  let refreshed: any;
  try {
    refreshed = await refreshToken(refresh); // Rafraîchissement du token
  } catch (e) {
    throw new Error('Impossible de rafraîchir le token');
  }

  if (!refreshed || !refreshed.access_token) {
    throw new Error('Impossible de rafraîchir le token');
  }
// Stockage des tokens dans localStorage
  if (typeof window !== 'undefined') {
    localStorage.setItem('access_token', refreshed.access_token);
    if (refreshed.refresh_token) localStorage.setItem('refresh_token', refreshed.refresh_token);
  }

  const headers =
    typeof options.headers === 'object'
      ? { ...(options.headers as Record<string, string>), Authorization: `Bearer ${refreshed.access_token}` }
      : { Authorization: `Bearer ${refreshed.access_token}` };
// Refaire l'appel API avec le nouveau token
  return fetch(`${API_URL}${path}`, { ...options, headers });
}
// Fonction principale pour faire des requêtes authentifiées
export async function fetchWithAuth(path: string, options: RequestInit = {}) {
  const access = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
  const baseHeaders = typeof options.headers === 'object' ? { ...(options.headers as Record<string, string>) } : {};
  const headers = { ...baseHeaders, ...(access ? { Authorization: `Bearer ${access}` } : {}) };

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
   // Si token expiré, tenter un rafraîchissement
  if (res.status === 401) {
    const refresh = typeof window !== 'undefined' ? localStorage.getItem('refresh_token') : null;
    if (!refresh) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
      }
      throw new Error('Not authenticated');
    }

    try {
      const retry = await tryRefreshAndRetry(path, options, refresh);
      return retry;
    } catch (e) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
      }
      throw e;
    }
  }

  return res;
}

// --- Utility: extraire/normaliser une date à partir de plusieurs clés possibles ---
function extractDateFromObj(obj: any, keys: string[]): string | null {
  for (const k of keys) {
    if (obj == null) break;
    const v = obj[k];
    if (v === undefined || v === null || v === '') continue;

    // si nombre (timestamp)
    if (typeof v === 'number') {
   	   const str = String(v);
      // 10 chiffres -> secondes, 13 -> ms
      const ms = str.length === 10 ? v * 1000 : v; 
      return new Date(ms).toISOString();
    }

    // si chaîne numérique
    if (typeof v === 'string' && /^\d+$/.test(v)) {
      const n = Number(v);
      const ms = String(v).length === 10 ? n * 1000 : n;
      return new Date(ms).toISOString();
    }

    // chaine régulière (ISO / yyyy-mm-dd / '/Date(123)/' ...)
    if (typeof v === 'string') {
      const m = v.match(/\/Date\((\d+)\)\//);
      if (m) {
        return new Date(Number(m[1])).toISOString();
      }
      // si format yyyy-mm-dd (sans heure) on peut normaliser directement
      return v;
    }
  }
  return null;
}

// --- Users ---
export async function fetchCurrentUser(): Promise<User> {
  const res = await fetchWithAuth('/users/me');
  if (!res.ok) {
    const text = await res.text().catch(() => '<no body>');
    throw new Error(`Erreur ${res.status} lors de la récupération de l'utilisateur courant: ${text}`);
  }
  return res.json();
}

/**
 * Récupère la liste de tous les médecins
 */
export async function fetchAllDoctors(): Promise<User[]> {
  const res = await fetchWithAuth('/users/doctors');
  if (!res.ok) {
    const text = await res.text().catch(() => '<no body>');
    throw new Error(`Erreur ${res.status} lors de la récupération des médecins: ${text}`);
  }
  return res.json();
}

// --- Patients ---
export async function fetchMyPatients(): Promise<Patient[]> {
  const res = await fetchWithAuth('/users/me/clients');
  if (!res.ok) throw new Error(`Erreur ${res.status} lors de la récupération des patients`);
  const data = await res.json();

  if (typeof window !== 'undefined') {
    console.debug('Raw patients from API:', data);
  }

  return data.map((p: any) => {
    const date = extractDateFromObj(p, [
      'date_de_naissance',
      'date_naissance',
      'dateOfBirth',
      'date_of_birth',
      'birth_date',
      'dob',
    ]);
    return {
      id: p.id,
      last_name: p.last_name ?? p.lastName ?? '',
      first_name: p.first_name ?? p.firstName ?? '',
      date_de_naissance: date ?? null,
      nss: p.nss ?? null,
    };
  });
}

/**
 * Récupère les médecins associés au patient connecté
 */
export async function fetchMyDoctors(): Promise<User[]> {
  const res = await fetchWithAuth('/users/me/doctors');
  if (!res.ok) {
    const text = await res.text().catch(() => '<no body>');
    throw new Error(`Erreur ${res.status} lors de la récupération des médecins: ${text}`);
  }
  
  const data = await res.json();
  
  // Transformation pour correspondre à l'interface User
  return data.map((d: any) => ({
    id: d.id,
    first_name: d.first_name ?? d.firstName ?? '',
    last_name: d.last_name ?? d.lastName ?? '',
    email: d.email,
    role: d.role,
    doctor_code: d.doctor_code ?? d.doctorCode ?? null
  }));
}

export async function fetchPatientById(id: number): Promise<Patient> {
  const res = await fetchWithAuth(`/users/${id}`);
  if (!res.ok) throw new Error('Impossible de récupérer le patient');
  const p = await res.json();

  const date = extractDateFromObj(p, [
    'date_de_naissance',
    'date_naissance',
    'dateOfBirth',
    'date_of_birth',
    'birth_date',
    'dob',
  ]);

  return {
    id: p.id,
    first_name: p.first_name ?? p.firstName ?? '',
    last_name: p.last_name ?? p.lastName ?? '',
    date_de_naissance: date ?? null,
    nss: p.nss ?? null,
  };
}

// --- Glycemias ---
export async function fetchGlycemias(clientId: number): Promise<Glycemia[]> {
  const res = await fetchWithAuth(`/glycemias?client_id=${clientId}`);
  if (!res.ok) throw new Error('Impossible de récupérer les glycémies');

  const data = await res.json();

  return data.map((g: any) => ({
    id: g.id,
    value: Number(g.value ?? g.level ?? g.glycemia ?? 0),
    timestamp: g.timestamp ?? g.created_at ?? g.date ?? null,
    remarks: g.remarks ?? g.context ?? g.note ?? '-',
    meal: g.meal ?? g.meal_type ?? 'Non spécifié',
    before_meal: g.before_meal ?? g.beforeMeal ?? null,
    tension: g.tension ?? g.tension_value ?? 'Non spécifié',
    client_id: clientId,
  }));
}

// --- Documents ---
export async function fetchDocuments(clientId: number): Promise<Document[]> {
  const res = await fetchWithAuth(`/documents?client_id=${clientId}`);
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Erreur ${res.status}: ${errorText}`);
  }
  return res.json();
}

export async function downloadDocument(documentId: number): Promise<Blob> {
  const res = await fetchWithAuth(`/documents/${documentId}/download`);
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Erreur ${res.status}: ${errorText}`);
  }
  return res.blob();
}

export async function uploadDocument(file: File, type: DocumentType, clientId: number): Promise<Document> {
  const formData = new FormData();
  formData.append('file', file);

  formData.append('type', String(type));
  formData.append('document_type', String(type));
  formData.append('client_id', clientId.toString());

  const res = await fetchWithAuth('/documents', {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Erreur ${res.status}: ${errorText}`);
  }

  const created = await res.json();
  if (typeof window !== 'undefined') console.debug('Document créé (backend):', created);

  return created;
}

// =============================================================================
// Fonctions de messagerie (ajoutées à la fin sans modifier le code existant)
// =============================================================================

/**
 * Récupère la conversation avec un utilisateur spécifique.
 * @param userId L'ID de l'utilisateur avec qui on veut la conversation.
 * @returns La liste des messages échangés.
 */
export async function fetchConversation(userId: number): Promise<Message[]> {
  const res = await fetchWithAuth(`/messages/with/${userId}`);
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Erreur ${res.status} lors de la récupération des messages: ${errorText}`);
  }
  return res.json();
}

/**
 * Envoie un message à un utilisateur.
 * @param receiverId L'ID du destinataire.
 * @param content Le contenu du message.
 * @returns Le message créé.
 */
export async function sendMessage(receiverId: number, content: string): Promise<Message> {
  const res = await fetchWithAuth('/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      receiver_id: receiverId,
      content: content,
    }),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Erreur ${res.status} lors de l'envoi du message: ${errorText}`);
  }
  return res.json();
}

/**
 * Récupère tous les messages de l'utilisateur courant
 */
export async function fetchAllMessages(): Promise<Message[]> {
  const res = await fetchWithAuth('/messages');
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Erreur ${res.status} lors de la récupération des messages: ${errorText}`);
  }
  return res.json();
}

/**
 * Marque un message comme lu
 * @param messageId L'ID du message à marquer comme lu
 */
export async function markMessageAsRead(messageId: number): Promise<Message> {
  const res = await fetchWithAuth(`/messages/${messageId}/read`, {
    method: 'PATCH',
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Erreur ${res.status} lors de la mise à jour du message: ${errorText}`);
  }
  return res.json();
}

/**
 * Récupère les messages non lus
 */
export async function fetchUnreadMessages(): Promise<Message[]> {
  const res = await fetchWithAuth('/messages/unread');
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Erreur ${res.status} lors de la récupération des messages non lus: ${errorText}`);
  }
  return res.json();
}
