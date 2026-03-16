import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Apply initial theme before first render to avoid flash
try {
  const raw = localStorage.getItem('rsvp-settings')
  const settings = raw ? JSON.parse(raw) : {}
  const theme = settings?.state?.theme ?? 'system'
  if (theme === 'dark') {
    document.documentElement.classList.add('dark')
  } else if (theme === 'system') {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    if (prefersDark) document.documentElement.classList.add('dark')
  }
} catch {
  // Ignore parse errors
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
