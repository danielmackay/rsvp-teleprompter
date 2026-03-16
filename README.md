# RSVP Teleprompter

A minimal, distraction-free teleprompter that displays your script one word at a time. The middle letter (or letters) of each word is highlighted in red, giving your eye a fixed anchor point so your brain can recognise the word faster — letting you read more naturally and confidently on camera.

![Editor](docs/screenshot-editor.png)

## How it works

Words are shown one at a time in the centre of the screen. The previous and next words appear dimly above and below for context. Two horizontal guide lines bracket the current word to keep your gaze steady.

The red highlight marks the middle of each word:
- **Odd-length words** — the single middle letter is red (e.g. `let`**`t`**`er`)
- **Even-length words** — the two middle letters are red (e.g. `re`**`ad`**`ing`)

Your brain locks onto that anchor and fills in the rest without needing to scan the whole word.

![Prompter](docs/screenshot-prompter.png)

## Getting started

```bash
bun install
bun dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Usage

1. **Paste your script** into the text area, or use the sample text to get a feel for it
2. **Set your speed** (60–300 wpm) and **font size** (32–96px) using the sliders
3. Click **Start prompter** — the screen goes fullscreen and playback begins immediately
4. Use the controls at any time:

| Control | Action |
|---------|--------|
| `Space` | Pause / resume |
| `←` / `↑` | Step back one word |
| `→` / `↓` | Step forward one word |
| Pause button | Pause / resume |
| WPM slider | Adjust speed live during playback |
| Exit button | Return to editor |

5. When the script ends, an **End of script** overlay appears. Click Exit to go back.

## Settings

Speed, font size, and theme are saved to `localStorage` and restored on next visit.

Use the **☀ / ☾ / ⊙** toggle in the top-right corner to switch between light, dark, and system theme.

## Tech stack

- [Bun](https://bun.sh) — package manager & dev server
- [Vite](https://vite.dev) + [React 19](https://react.dev) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [Zustand](https://zustand.docs.pmnd.rs) with `persist` middleware
