/**
 * Pixel-art logos written as text (frontmatter `art.type: pixels`).
 *   #  solid pixel     +  half tone (45 %)     -  light tone (18 %)     .  or space  empty
 * Each frame is one block of rows; all frames share the size of the largest one.
 */
export interface Run { x: number; y: number; w: number; o: number }

export const tones: Record<string, number> = { '#': 1, '+': 0.45, '-': 0.18 };

export function parseFrames(frames: string[]) {
  const rows = frames.map((f) => f.replace(/\s+$/, '').split('\n').map((r) => r.replace(/\s+$/, '')));
  const w = Math.max(...rows.flat().map((r) => r.length));
  const h = Math.max(...rows.map((r) => r.length));
  // Horizontal runs of the same tone → far fewer <rect>s
  const runs = rows.map((frame) =>
    frame.flatMap((row, y) => {
      const out: Run[] = [];
      [...row].forEach((c, x) => {
        const o = tones[c];
        if (!o) return;
        const last = out.at(-1);
        if (last && last.x + last.w === x && last.o === o) last.w++;
        else out.push({ x, y, w: 1, o });
      });
      return out;
    }),
  );
  return { w, h, runs };
}

let n = 0;
/** Unique id for clip paths (several logos can share a page) */
export const uid = (prefix: string) => `${prefix}-${++n}`;
