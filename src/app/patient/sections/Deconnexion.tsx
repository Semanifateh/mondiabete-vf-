'use client'

import { LogOut } from 'lucide-react'
import { useRouter } from 'next/navigation'

export function Sidebar() {
  const router = useRouter()

  const handleLogout = () => {
    // ajouter la logique de déconnexion (par exemple, nettoyage des tokens, cookies)
    // Puis rediriger vers la page de connexion
    router.push('/login')
  }

  return (
    <aside>
      {/* ... tes autres liens ... */}

      <button
        onClick={handleLogout}
        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-200 rounded"
        type="button"
      >
        <LogOut size={20} />
        Déconnexion
      </button>
    </aside>
  )
}
