/**
 * Turns Unicode line and paragraph separators into newlines.
 * Titles pasted into Sanity from a design tool carry them where the designer
 * broke the line, and browsers only honor a newline (with `white-space: pre-line`).
 */
const SEPARATORS = new RegExp("[" + String.fromCharCode(0x2028, 0x2029) + "]", "g");

export function withLineBreaks(text: string) {
  return text.replace(SEPARATORS, "\n");
}
