import { Home, Users, LogOut } from 'lucide-react'
import HomePage from '../pages/home/Index'
import UsersPage from '../pages/users/Index'
import type { AppPage, MenuItem } from './pageTypes'

export const basePages: AppPage[] = [
  {
    path: '/',
    element: <HomePage />,
    title: 'Início',
    description: 'Página inicial',
    icon: Home,
  },
  {
    path: '/users',
    element: <UsersPage />,
    title: 'Usuários',
    description: 'Veja os usuários cadastrados',
    icon: Users,
    group: 'Administração',
    adminOnly: true,
  },
]

export const logoutMenuItem: MenuItem = {
  path: '/logout',
  title: 'Sair',
  description: 'Deslogar da sua conta',
  icon: LogOut,
}
