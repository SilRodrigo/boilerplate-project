import React from 'react'
import { Home } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AppMenu } from './app-menu'

export default function ContentWrapper({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col">
            <div className="flex-1 flex items-start justify-center px-4 py-8">
                <div className="bg-white rounded-xl p-4 md:p-8 w-full md:w-4/5 shadow-lg">
                    {/* Navegação em todas as páginas: volta para o início e abre o menu */}
                    <nav className="flex items-center gap-4 border-b pb-3 mb-4">
                        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium hover:underline">
                            <Home className="size-4" />
                            Início
                        </Link>
                        <AppMenu />
                    </nav>
                    <div className='container mx-auto flex flex-col gap-3'>
                        {children}
                    </div>
                </div>
            </div>
        </div>
    )
}
