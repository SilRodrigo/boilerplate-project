import { useEffect, useState, type ReactNode } from 'react'
import { ChevronRight, LayoutDashboard, LogOut, PanelLeft } from 'lucide-react'
import { Link, NavLink, matchPath, useLocation } from 'react-router-dom'
import { APP_TITLE } from '@/config/app'
import type { MenuItem } from '@/config/pageTypes'
import { useAuth } from '@/contexts/AuthContext'
import { allPages, useMenuItems } from '@/hooks/useMenuItems'
import { cn } from '@/lib/utils'

const CHAVE_RECOLHIDO = 'layout.menuRecolhido'

/** "maria.souza@empresa.com" → "MS" */
const iniciais = (email: string) =>
    email.split('@')[0].split(/[._-]+/).filter(Boolean).slice(0, 2).map((parte) => parte[0]!.toUpperCase()).join('') || '?'

/** Menu items in sections, in the order each section first appears; items without a section come first. */
function porGrupo(itens: MenuItem[]): Array<{ grupo?: string; itens: MenuItem[] }> {
    const grupos: Array<{ grupo?: string; itens: MenuItem[] }> = []
    for (const item of itens) {
        const existente = grupos.find((g) => g.grupo === item.group)
        if (existente) existente.itens.push(item)
        else grupos.push({ grupo: item.group, itens: [item] })
    }
    return grupos.sort((a, b) => Number(Boolean(a.grupo)) - Number(Boolean(b.grupo)))
}

function lerRecolhido() {
    try {
        return localStorage.getItem(CHAVE_RECOLHIDO) === '1'
    } catch {
        return false
    }
}

/**
 * Layout of every logged-in page (shadcn/ui dashboard style): a sidebar with the menu in sections, which
 * collapses to icons on desktop and becomes a drawer on small screens; a header with the sidebar toggle
 * and a breadcrumb; the page content below.
 */
export default function ContentWrapper({ children }: { children: ReactNode }) {
    const { user } = useAuth()
    const { pathname } = useLocation()
    const [recolhido, setRecolhido] = useState(lerRecolhido)
    const [gavetaAberta, setGavetaAberta] = useState(false)
    const itens = useMenuItems().filter((item) => item.path !== '/logout')
    const atual = allPages.find((page) => matchPath(page.path, pathname))

    // The drawer closes after picking a page, and when the screen grows to desktop size
    const fecharGaveta = () => setGavetaAberta(false)
    useEffect(fecharGaveta, [pathname])
    useEffect(() => {
        const desktop = window.matchMedia('(min-width: 768px)')
        desktop.addEventListener('change', fecharGaveta)
        return () => desktop.removeEventListener('change', fecharGaveta)
    }, [])

    const alternarMenu = () => {
        if (window.matchMedia('(min-width: 768px)').matches) {
            setRecolhido((valor) => {
                try { localStorage.setItem(CHAVE_RECOLHIDO, valor ? '0' : '1') } catch { /* sem localStorage: só nesta visita */ }
                return !valor
            })
        } else {
            setGavetaAberta((valor) => !valor)
        }
    }

    // Collapsed applies to desktop only; the mobile drawer always shows labels
    const soIcones = recolhido && !gavetaAberta

    return (
        <div className="min-h-screen bg-background md:flex">
            <aside
                className={cn(
                    'fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r bg-muted/40 backdrop-blur transition-[transform,width] duration-200 md:sticky md:top-0 md:h-screen md:translate-x-0 md:bg-muted/40',
                    gavetaAberta ? 'translate-x-0 bg-background' : '-translate-x-full',
                    soIcones && 'md:w-14',
                )}
            >
                <Link to="/" onClick={fecharGaveta} className={cn('flex items-center gap-2 p-3', soIcones && 'md:justify-center md:px-0')}>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                        <LayoutDashboard className="size-4" />
                    </span>
                    <span className={cn('truncate text-sm font-semibold', soIcones && 'md:hidden')}>{APP_TITLE}</span>
                </Link>

                <nav className="flex-1 overflow-y-auto px-2" aria-label="Menu principal">
                    {porGrupo(itens).map(({ grupo, itens: doGrupo }) => (
                        <div key={grupo ?? '-'} className="py-2">
                            {grupo && (
                                <p className={cn('px-2 pb-1 text-xs font-medium text-muted-foreground', soIcones && 'md:hidden')}>{grupo}</p>
                            )}
                            {doGrupo.map(({ path, title, icon: Icone }) => (
                                <NavLink
                                    key={path}
                                    to={path}
                                    end={path === '/'}
                                    title={soIcones ? title : undefined}
                                    onClick={fecharGaveta}
                                    className={({ isActive }) => cn(
                                        'flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors',
                                        soIcones && 'md:justify-center',
                                        isActive ? 'bg-accent font-medium text-accent-foreground' : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                                    )}
                                >
                                    <Icone className="size-4 shrink-0" />
                                    <span className={cn('truncate', soIcones && 'md:hidden')}>{title}</span>
                                </NavLink>
                            ))}
                        </div>
                    ))}
                </nav>

                <div className={cn('flex items-center gap-2 border-t p-2', soIcones && 'md:flex-col')}>
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium">
                        {iniciais(user?.email ?? '')}
                    </div>
                    <div className={cn('min-w-0 flex-1 leading-tight', soIcones && 'md:hidden')}>
                        <p className="truncate text-sm font-medium">{user?.email?.split('@')[0]}</p>
                        <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
                    </div>
                    <Link to="/logout" className="rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground" title="Sair" aria-label="Sair">
                        <LogOut className="size-4" />
                    </Link>
                </div>
            </aside>

            {gavetaAberta && <div className="fixed inset-0 z-30 bg-black/40 md:hidden" onClick={fecharGaveta} />}

            <div className="flex min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-20 flex h-12 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur">
                    <button
                        type="button"
                        onClick={alternarMenu}
                        className="-ml-1 rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                        aria-label={recolhido ? 'Expandir menu' : 'Recolher menu'}
                    >
                        <PanelLeft className="size-4" />
                    </button>
                    <span className="h-4 w-px bg-border" />
                    <nav className="flex min-w-0 items-center gap-1.5 text-sm" aria-label="Você está em">
                        {atual?.group && (
                            <>
                                <span className="hidden text-muted-foreground sm:inline">{atual.group}</span>
                                <ChevronRight className="hidden size-3.5 text-muted-foreground sm:inline" />
                            </>
                        )}
                        <span className="truncate font-medium">{atual?.title}</span>
                    </nav>
                </header>
                <main className="flex-1 p-4 md:p-6">
                    <div className="mx-auto flex max-w-6xl flex-col gap-4">{children}</div>
                </main>
            </div>
        </div>
    )
}
