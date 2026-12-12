import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

export interface AppPage {
  path: string
  element: ReactNode
  title: string
  description: string
  icon: LucideIcon
  /** Sidebar section the page shows under (e.g. "Operação"). Pages without one go at the top. */
  group?: string
  adminOnly?: boolean
  hideFromMenu?: boolean
  /** Detail pages: where the back button in the top bar goes (e.g. '/clientes' for '/clientes/:id'). */
  parent?: string
}

export type MenuItem = Pick<AppPage, 'path' | 'title' | 'description' | 'icon' | 'group'>
