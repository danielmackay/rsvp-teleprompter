/**
 * Returns the middle letter(s) of a word as the highlighted segment.
 * Odd-length words: single middle letter.
 * Even-length words: middle two letters.
 */
export function getOrp(word: string): { head: string; mid: string; tail: string } {
  const len = word.length

  if (len === 0) return { head: '', mid: '', tail: '' }

  if (len % 2 === 1) {
    // Odd: single middle letter
    const m = Math.floor(len / 2)
    return { head: word.slice(0, m), mid: word.slice(m, m + 1), tail: word.slice(m + 1) }
  } else {
    // Even: middle two letters
    const m = len / 2 - 1
    return { head: word.slice(0, m), mid: word.slice(m, m + 2), tail: word.slice(m + 2) }
  }
}
