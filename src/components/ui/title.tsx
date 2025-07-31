import { ReactNode } from "react"

export function Title({ children }: { children: ReactNode }) {
  return (
    <h1 className="text-2xl font-bold tracking-tight">{children}</h1>
  )
}
