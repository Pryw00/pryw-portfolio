/**
 * Project artwork — single source of truth for the `art` frontmatter field.
 * Used by src/content.config.ts (validation) and the components (types).
 * Guide: src/content/projects/README.md → "Arte del bloque".
 */
import { z } from 'astro/zod';

/** SVG illustrations drawn in code (`currentColor`), one file each in art/*.astro */
export const generativeVariants = ['pixel', 'bars', 'shield', 'waves', 'dots', 'pet'] as const;
export type GenerativeVariant = (typeof generativeVariants)[number];

/** Motion presets for logos (image / pixels). The logo stays centred. */
export const motions = ['none', 'float', 'bob', 'sway', 'spin', 'pulse'] as const;
export type Motion = (typeof motions)[number];

const variant = z.enum(generativeVariants);
const logo = {
  motion: z.enum(motions).default('float'),
  /** Generative art drawn behind the logo, at half opacity */
  backdrop: variant.optional(),
  /** Logo width relative to the art box, 0–1 */
  scale: z.number().min(0.1).max(1).default(0.6),
};

export const artSchema = z.union([
  variant,
  /** Pixel art written as text: one string per frame. `#` solid, `+` half tone, `-` light tone, `.` empty */
  z.object({
    type: z.literal('pixels'),
    frames: z.array(z.string()).min(1),
    fps: z.number().positive().default(4),
    /** Steps each frame lasts, e.g. [8, 1] = long rest then a quick blink. Default 1 each */
    hold: z.array(z.number().int().positive()).optional(),
    ...logo,
  }),
  /** SVG / PNG logo in public/. tint "ink" paints its silhouette in the block's ink colour */
  z.object({
    type: z.literal('image'),
    src: z.string(),
    tint: z.enum(['ink', 'original']).default('ink'),
    pixelated: z.boolean().default(false),
    ...logo,
  }),
]);

export type Art = z.infer<typeof artSchema>;
