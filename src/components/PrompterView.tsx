import { useEffect, useRef } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { useTeleprompterStore } from '../store/teleprompterStore'
import { PrompterScreen } from './PrompterScreen'
import { useKeyboard } from '../hooks/useKeyboard'

export function PrompterView() {
  const { playing, done, wpm, exitPrompter, togglePause, stepForward, setWpm } =
    useTeleprompterStore(useShallow((s) => ({
      playing: s.playing,
      done: s.done,
      wpm: s.wpm,
      exitPrompter: s.exitPrompter,
      togglePause: s.togglePause,
      stepForward: s.stepForward,
      setWpm: s.setWpm,
    })))

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useKeyboard()

  // Timer loop — reads latest WPM from store on each tick via getState()
  useEffect(() => {
    if (!playing || done) {
      if (timerRef.current) clearTimeout(timerRef.current)
      return
    }

    const schedule = () => {
      const currentWpm = useTeleprompterStore.getState().wpm
      timerRef.current = setTimeout(() => {
        const isStillPlaying = useTeleprompterStore.getState().playing
        if (isStillPlaying) {
          stepForward()
          schedule()
        }
      }, 60000 / currentWpm)
    }

    schedule()

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [playing, done, stepForward])

  // Fullscreen management
  useEffect(() => {
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {})
    }

    const onFullscreenChange = () => {
      if (!document.fullscreenElement) {
        // User pressed Escape — fullscreen exited externally
      }
    }
    document.addEventListener('fullscreenchange', onFullscreenChange)

    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange)
      if (document.exitFullscreen && document.fullscreenElement) {
        document.exitFullscreen().catch(() => {})
      }
    }
  }, [])

  const handleExit = () => {
    exitPrompter()
  }

  return (
    <div
      className="flex flex-col h-screen w-screen"
      style={{ backgroundColor: '#0a0a0a' }}
    >
      <PrompterScreen />

      {/* Controls bar */}
      <div
        className="flex items-center gap-4 px-6 py-3 border-t"
        style={{ backgroundColor: '#111', borderColor: '#222' }}
      >
        {/* Pause/Play */}
        <button
          onClick={togglePause}
          className="text-white/80 hover:text-white font-mono text-sm px-3 py-1.5 rounded border border-white/20 hover:border-white/40 transition-colors min-w-[80px]"
        >
          {playing ? '⏸ Pause' : '▶ Play'}
        </button>

        {/* WPM display + slider */}
        <div className="flex items-center gap-3 flex-1 max-w-xs">
          <span className="text-white/50 text-xs font-mono whitespace-nowrap">{wpm} wpm</span>
          <input
            type="range"
            min={60}
            max={300}
            step={10}
            value={wpm}
            onChange={(e) => setWpm(Number(e.target.value))}
            className="flex-1 accent-red-500"
          />
        </div>

        <div className="flex-1" />

        {/* Exit */}
        <button
          onClick={handleExit}
          className="text-white/60 hover:text-white font-mono text-sm px-3 py-1.5 rounded border border-white/20 hover:border-white/40 transition-colors"
        >
          ✕ Exit
        </button>
      </div>
    </div>
  )
}
