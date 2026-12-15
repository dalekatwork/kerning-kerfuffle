// Greedy line breaking: put words on a line until the next one does not fit.
// Widths come from the browser's canvas measureText, so they vary between machines and fonts.
// No hyphenation, no kerning pairs, no look-ahead, so justified lines can have huge gaps.

export interface Line {
  words: string[];
  width: number; // natural width, with normal spaces
  last: boolean; // last line of a paragraph
}

export function breakLines(text: string, measure: (s: string) => number, column: number): Line[] {
  const space = measure(" ");
  const lines: Line[] = [];
  for (const paragraph of text.split(/\n\s*\n/)) {
    const words = paragraph.split(/\s+/).filter(Boolean);
    let line: string[] = [];
    let width = 0;
    for (const word of words) {
      const w = measure(word);
      const next = line.length ? width + space + w : w;
      if (line.length && next > column) {
        lines.push({ words: line, width, last: false });
        line = [word];
        width = w;
      } else {
        line.push(word);
        width = next;
      }
    }
    if (line.length) lines.push({ words: line, width, last: true });
  }
  return lines;
}

/** How stretched a justified line's spaces are, as a multiple of a normal space. */
export function stretch(line: Line, measure: (s: string) => number, column: number): number {
  const gaps = line.words.length - 1;
  if (line.last || gaps === 0) return 1;
  const space = measure(" ");
  return (column - line.width + gaps * space) / (gaps * space);
}
