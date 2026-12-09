import { basePages, logoutMenuItem } from "@/config/basePages"
import { pages } from "@/config/pages"
import type { MenuItem } from "@/config/pageTypes"
import { useAdminAccess } from "./useAdminAccess"

// Menu order: Home, then the project's pages, then the boilerplate's grouped pages (e.g. "Administração") last
export const allPages = [
  ...basePages.filter((page) => !page.group),
  ...pages,
  ...basePages.filter((page) => page.group),
]

export function useMenuItems(): MenuItem[] {
  const isAdmin = useAdminAccess()

  return [
    ...allPages.filter((page) => !page.hideFromMenu && (!page.adminOnly || isAdmin)),
    logoutMenuItem,
  ]
}
