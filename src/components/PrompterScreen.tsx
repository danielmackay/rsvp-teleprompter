import { useShallow } from 'zustand/react/shallow'
import { useTeleprompterStore } from '../store/teleprompterStore'
import { getOrp } from '../utils/orp'

export function PrompterScreen() {
  const { words, idx, done, wpm, fontSize } = useTeleprompterStore(useShallow((s) => ({
    words: s.words,
    idx: s.idx,
    done: s.done,
    wpm: s.wpm,
    fontSize: s.fontSize,
  })))

  const prevWord = idx > 0 ? words[idx - 1] : ''
  const currentWord = words[idx] ?? ''
  const nextWord = idx < words.length - 1 ? words[idx + 1] : ''
  const progress = words.length > 1 ? idx / (words.length - 1) : 0

  const { head, mid, tail } = getOrp(currentWord)

  return (
    <div
      className="relative flex-1 flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: '#0a0a0a' }}
    >
      {/* WPM badge */}
      <div className="absolute top-4 right-4 text-sm font-mono text-white/40">
        {wpm} wpm
      </div>

      {/* Word display area */}
      <div className="flex flex-col items-center gap-6 select-none">
        {/* Previous word */}
        <div
          className="text-white/25 font-mono transition-all duration-100"
          style={{ fontSize: Math.round(fontSize * 0.55) }}
        >
          {prevWord || '\u00a0'}
        </div>

        {/* Top focus line */}
        <div className="w-64 h-px" style={{ backgroundColor: 'rgba(220,38,38,0.4)' }} />

        {/* Current word with ORP */}
        <div
          className="font-mono font-medium tracking-wide transition-all duration-75"
          style={{ fontSize }}
        >
          <span className="text-white">{head}</span>
          <span style={{ color: '#ef4444' }}>{mid}</span>
          <span className="text-white">{tail}</span>
        </div>

        {/* Bottom focus line */}
        <div className="w-64 h-px" style={{ backgroundColor: 'rgba(220,38,38,0.4)' }} />

        {/* Next word */}
        <div
          className="text-white/25 font-mono transition-all duration-100"
          style={{ fontSize: Math.round(fontSize * 0.55) }}
        >
          {nextWord || '\u00a0'}
        </div>
      </div>

      {/* End-of-script overlay */}
      {done && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/70">
          <div className="text-center">
            <div className="text-white text-3xl font-semibold mb-2">End of script</div>
            <div className="text-white/50 text-sm">Press Exit to return to editor</div>
          </div>
        </div>
      )}

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
        <div
          className="h-full transition-all duration-150"
          style={{ width: `${progress * 100}%`, backgroundColor: '#ef4444' }}
        />
      </div>
    </div>
  )
}
