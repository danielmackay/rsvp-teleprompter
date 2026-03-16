import { useEffect } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { useTeleprompterStore } from './store/teleprompterStore'
import { EditorView } from './components/EditorView'
import { PrompterView } from './components/PrompterView'

function applyTheme(theme: 'light' | 'dark' | 'system') {
  const root = document.documentElement
  if (theme === 'dark') {
    root.classList.add('dark')
  } else if (theme === 'light') {
    root.classList.remove('dark')
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    root.classList.toggle('dark', prefersDark)
  }
}

export default function App() {
  const { theme, view } = useTeleprompterStore(useShallow((s) => ({
    theme: s.theme,
    view: s.view,
  })))

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useEffect(() => {
    if (theme !== 'system') return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = () => applyTheme('system')
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [theme])

  return view === 'editor' ? <EditorView /> : <PrompterView />
}
