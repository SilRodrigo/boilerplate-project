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
      {/* Phones: the top bar already shows the title */}
      <h1 className="hidden text-xl font-semibold md:block">{title}</h1>
      {/* Phones: the actions go below the title, full width, aligned with the text */}
      <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center max-sm:[&>*]:w-full">
        {headerActions}
        {onCreate && isAdmin && <Button className="cursor-pointer" onClick={onCreate}>{newButtonLabel}</Button>}
      </div>
    </div>
  )
}
