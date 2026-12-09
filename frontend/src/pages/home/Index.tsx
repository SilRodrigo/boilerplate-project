import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useMenuItems } from '../../hooks/useMenuItems'

/** Home: a greeting and a shortcut to each page the user can open. */
export default function HomePage() {
  const { user } = useAuth()
  const atalhos = useMenuItems().filter((item) => item.path !== '/' && item.path !== '/logout')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Olá{user?.email ? `, ${user.email.split('@')[0]}` : ''}</h1>
        <p className="text-sm text-muted-foreground">Escolha por onde começar.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {atalhos.map(({ path, title, description, icon: Icone }) => (
          <Link key={path} to={path} className="group rounded-xl border bg-card p-5 shadow-xs transition-colors hover:bg-accent/50">
            <Icone className="mb-3 size-5 text-muted-foreground group-hover:text-foreground" />
            <h2 className="font-medium">{title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
