import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Theme = 'light' | 'dark' | 'system'
type View = 'editor' | 'prompter'

interface TeleprompterState {
  // Persisted settings
  wpm: number
  fontSize: number
  theme: Theme

  // Runtime state
  script: string
  words: string[]
  idx: number
  playing: boolean
  done: boolean
  view: View

  // Actions
  startPrompter: (script: string) => void
  togglePause: () => void
  stepForward: () => void
  stepBackward: () => void
  exitPrompter: () => void
  setWpm: (n: number) => void
  setFontSize: (n: number) => void
  setTheme: (t: Theme) => void
}

export const useTeleprompterStore = create<TeleprompterState>()(
  persist(
    (set, get) => ({
      // Persisted defaults
      wpm: 120,
      fontSize: 64,
      theme: 'system',

      // Runtime defaults
      script: '',
      words: [],
      idx: 0,
      playing: false,
      done: false,
      view: 'editor',

      startPrompter: (script: string) => {
        const words = script.split(/\s+/).filter(Boolean)
        set({ script, words, idx: 0, playing: true, done: false, view: 'prompter' })
      },

      togglePause: () => {
        set((s) => ({ playing: !s.playing }))
      },

      stepForward: () => {
        const { idx, words } = get()
        if (idx < words.length - 1) {
          set({ idx: idx + 1 })
        } else {
          set({ playing: false, done: true })
        }
      },

      stepBackward: () => {
        const { idx } = get()
        if (idx > 0) {
          set({ idx: idx - 1, done: false })
        }
      },

      exitPrompter: () => {
        set({ view: 'editor', playing: false, idx: 0, done: false })
      },

      setWpm: (n) => set({ wpm: n }),
      setFontSize: (n) => set({ fontSize: n }),
      setTheme: (t) => set({ theme: t }),
    }),
    {
      name: 'rsvp-settings',
      partialize: (state) => ({
        wpm: state.wpm,
        fontSize: state.fontSize,
        theme: state.theme,
      }),
    }
  )
)
