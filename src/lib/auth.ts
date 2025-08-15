/* ***********************************************************
# Nom ........ : auth.ts
# Description : Fichier utilitaire pour gérer l'authentification
#               (login, refresh token, logout) côté frontend
# Auteur ..... : Semani Fateh
# Version .... : V0.1 du 15/08/2025
# Licence .... : Réalisé dans le cadre du cours
#                Réalisation de programme
# Langage .... : TypeScript (Next.js / Frontend)
*********************************************************** */



// URL de base de l'API, récupérée depuis les variables d'environnement.
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function login(email: string, password: string) {
  // Création d'un corps de requête au format URL-encoded
  const body = new URLSearchParams();
  body.append('username', email); // FastAPI attend "username" même si c'est un email
  body.append('password', password);
 // Envoi de la requête POST au backend pour se connecter
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });

  let data;
  try {
      // On essaie de parser la réponse en JSON
    data = await res.json();
  } catch {
  // Si ce n'est pas du JSON valide, on lève une erreur
    throw new Error('Réponse invalide du serveur');
  }
// Si le serveur répond avec une erreur HTTP, on lève une exception
  if (!res.ok) {
    throw new Error(data.detail || 'Erreur lors de la connexion');
  }
  // Si on est côté client (navigateur), on stocke les tokens dans le localStorage
  if (typeof window !== 'undefined') {
    localStorage.setItem('access_token', data.access_token);
    if (data.refresh_token) localStorage.setItem('refresh_token', data.refresh_token);
  }
  // Retourne les données reçues du backend (tokens, user info, etc.)
  return data;
}

/**
 * Fonction pour rafraîchir le token d'accès en utilisant le refresh token.
 * @param refreshToken - Le refresh token
 * @returns Les nouveaux tokens ou null si échec
 */


export async function refreshToken(refreshToken: string) {
  try {
    // Envoi de la requête POST au backend pour rafraîchir le token
    const res = await fetch(`${API_URL}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: refreshToken }),
    });

    let data;
    try {
      data = await res.json();// On parse la réponse JSON
    } catch {
      return null; // Si ce n'est pas du JSON valide, on retourne null
    }
    // Si le serveur répond avec une erreur HTTP, on log et retourne null
    if (!res.ok) {
      console.warn('[auth] refreshToken non ok', data);
      return null;
    }

    return data; // Retourne les nouveaux tokens
  } catch (e) {
    console.error('[auth] refreshToken error', e);
    return null;
  }
}


/**
 * Fonction pour se déconnecter.
 * Supprime les tokens du localStorage.
 */
export function logout() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  }
}

