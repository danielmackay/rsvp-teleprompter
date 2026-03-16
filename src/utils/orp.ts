/**
 * Returns the ORP (Optimal Recognition Point) pivot split for a word.
 * The "head" is highlighted in red — the fixation anchor for bionic reading.
 */
export function getOrp(word: string): { head: string; tail: string } {
  const len = word.length
  let pivot: number

  if (len <= 1) pivot = 1
  else if (len <= 3) pivot = 1
  else if (len <= 6) pivot = 2
  else pivot = 3

  return {
    head: word.slice(0, pivot),
    tail: word.slice(pivot),
  }
}
