import { useEffect } from 'react'
import { useTeleprompterStore } from '../store/teleprompterStore'

export function useKeyboard() {
  const togglePause = useTeleprompterStore((s) => s.togglePause)
  const stepForward = useTeleprompterStore((s) => s.stepForward)
  const stepBackward = useTeleprompterStore((s) => s.stepBackward)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Don't steal input from form elements
      const tag = (e.target as HTMLElement).tagName
      if (tag === 'TEXTAREA' || tag === 'INPUT') return

      switch (e.key) {
        case ' ':
          e.preventDefault()
          togglePause()
          break
        case 'ArrowRight':
        case 'ArrowDown':
          e.preventDefault()
          stepForward()
          break
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault()
          stepBackward()
          break
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [togglePause, stepForward, stepBackward])
}
