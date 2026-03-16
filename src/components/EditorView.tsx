import { useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { useTeleprompterStore } from '../store/teleprompterStore'
import { ThemeToggle } from './ThemeToggle'

export function EditorView() {
  const { wpm, fontSize, startPrompter, setWpm, setFontSize } = useTeleprompterStore(
    useShallow((s) => ({
      wpm: s.wpm,
      fontSize: s.fontSize,
      startPrompter: s.startPrompter,
      setWpm: s.setWpm,
      setFontSize: s.setFontSize,
    }))
  )

  const [script, setScript] = useState(
    'Welcome to your teleprompter. This tool uses a technique called Bionic Reading, where the first letters of each word are highlighted in red to guide your eyes to the optimal recognition point. Your brain then fills in the rest naturally, helping you read faster and more confidently on camera. Try adjusting the scroll speed and font size to suit your pace. Press the spacebar at any time to pause and resume. Good luck with your recording!'
  )

  const handleStart = () => {
    if (script.trim()) startPrompter(script)
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors">
      <div className="max-w-2xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">RSVP Teleprompter</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Paste your script and start reading at speed
            </p>
          </div>
          <ThemeToggle />
        </div>

        {/* Script textarea */}
        <textarea
          value={script}
          onChange={(e) => setScript(e.target.value)}
          placeholder="Paste or type your script here..."
          className="w-full h-56 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 px-4 py-3 text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-600 resize-none focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-colors"
        />

        {/* Settings */}
        <div className="mt-6 space-y-5">
          {/* WPM slider */}
          <div>
            <div className="flex justify-between text-sm mb-2">
              <label className="font-medium text-gray-700 dark:text-gray-300">Speed</label>
              <span className="font-mono text-gray-500 dark:text-gray-400">{wpm} wpm</span>
            </div>
            <input
              type="range"
              min={60}
              max={300}
              step={10}
              value={wpm}
              onChange={(e) => setWpm(Number(e.target.value))}
              className="w-full accent-red-500"
            />
            <div className="flex justify-between text-xs text-gray-400 dark:text-gray-600 mt-1">
              <span>60</span>
              <span>300</span>
            </div>
          </div>

          {/* Font size slider */}
          <div>
            <div className="flex justify-between text-sm mb-2">
              <label className="font-medium text-gray-700 dark:text-gray-300">Font size</label>
              <span className="font-mono text-gray-500 dark:text-gray-400">{fontSize}px</span>
            </div>
            <input
              type="range"
              min={32}
              max={96}
              step={4}
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-full accent-red-500"
            />
            <div className="flex justify-between text-xs text-gray-400 dark:text-gray-600 mt-1">
              <span>32px</span>
              <span>96px</span>
            </div>
          </div>
        </div>

        {/* Start button */}
        <button
          onClick={handleStart}
          disabled={!script.trim()}
          className="mt-8 w-full py-3 rounded-lg bg-red-600 hover:bg-red-500 disabled:bg-gray-200 dark:disabled:bg-gray-800 disabled:text-gray-400 dark:disabled:text-gray-600 text-white font-semibold transition-colors text-sm disabled:cursor-not-allowed"
        >
          Start prompter
        </button>
      </div>
    </div>
  )
}
