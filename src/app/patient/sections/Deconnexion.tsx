'use client'

import { LogOut } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { logout } from '@/lib/auth'

export function Sidebar() {
  const router = useRouter()

  const handleLogout = () => {
    // 1. Déconnecter l'utilisateur (supprimer les tokens)
    logout();
    
    // 2. Rediriger vers la page d'accueil
    router.push('/');
    
    // 3. Forcer le rechargement complet de la page pour vider le cache
    window.location.href = '/';
  }

  return (
    <aside>
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-200 rounded transition-colors duration-200"
        type="button"
      >
        <LogOut size={20} />
        <span className="font-medium">Déconnexion</span>
      </button>
    </aside>
  )
}
