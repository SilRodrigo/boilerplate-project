import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { Toaster } from './components/ui/sonner'
import { APP_TITLE } from './config/app'

document.title = APP_TITLE

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    {/* Toasts (saved, errors...) for every page: without it, toast() calls show nothing */}
    <Toaster richColors position="top-right" />
  </StrictMode>,
)
