import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { useAdminAccess } from "@/hooks/useAdminAccess"

interface ListHeaderProps {
  title: string
  onCreate?: () => void
  newButtonLabel?: string
  headerActions?: ReactNode
}

export function ListHeader({ title, onCreate, newButtonLabel = "Novo", headerActions }: ListHeaderProps) {
  const isAdmin = useAdminAccess()

  return (
    // On small screens the actions drop below the title instead of going off screen
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h1 className="text-xl font-semibold">{title}</h1>
      <div className="flex flex-wrap items-center gap-2">
        {headerActions}
        {onCreate && isAdmin && <Button className="cursor-pointer" onClick={onCreate}>{newButtonLabel}</Button>}
      </div>
    </div>
  )
}
