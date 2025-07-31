import { ReactNode } from "react"

export function Card({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl shadow-md bg-white dark:bg-gray-900 p-4">
      {children}
    </div>
  )
}

export function CardContent({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-4">
      {children}
    </div>
  )
}
