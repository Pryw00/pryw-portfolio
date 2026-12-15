import type { GenerativeVariant } from './schema';
import Pixel from './Pixel.astro';
import Bars from './Bars.astro';
import Shield from './Shield.astro';
import Waves from './Waves.astro';
import Dots from './Dots.astro';
import Pet from './Pet.astro';

/** Generative variant → component. Each receives `{ seed }` and returns SVG children for a 400×400 viewBox. */
export const generative: Record<GenerativeVariant, (props: { seed: string }) => any> = {
  pixel: Pixel,
  bars: Bars,
  shield: Shield,
  waves: Waves,
  dots: Dots,
  pet: Pet,
};
