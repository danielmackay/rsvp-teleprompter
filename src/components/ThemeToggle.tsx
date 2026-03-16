import { useShallow } from 'zustand/react/shallow'
import { useTeleprompterStore } from '../store/teleprompterStore'

type Theme = 'light' | 'dark' | 'system'

const options: { value: Theme; label: string }[] = [
  { value: 'light', label: '☀' },
  { value: 'dark', label: '☾' },
  { value: 'system', label: '⊙' },
]

export function ThemeToggle() {
  const { theme, setTheme } = useTeleprompterStore(useShallow((s) => ({
    theme: s.theme,
    setTheme: s.setTheme,
  })))

  return (
    <div className="flex gap-1 items-center">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => setTheme(opt.value)}
          title={opt.value}
          className={[
            'w-8 h-8 rounded text-sm transition-colors',
            theme === opt.value
              ? 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white'
              : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300',
          ].join(' ')}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
