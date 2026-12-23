/** Terms that must never break across lines (e.g. at their hyphens). */
const NO_WRAP_TERMS = ['[e-spres-oh]'];

const pattern = new RegExp(`(${NO_WRAP_TERMS.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`);

/** Splits text into segments, flagging the ones to render inside `<span class="nowrap">`. */
export function splitNoWrap(text: string): { text: string; nowrap: boolean }[] {
  return text
    .split(pattern)
    .filter(Boolean)
    .map((t) => ({ text: t, nowrap: NO_WRAP_TERMS.includes(t) }));
}
