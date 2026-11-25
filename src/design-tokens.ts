/**
 * DESIGN TOKENS — the single source of truth for the brand's look.
 *
 * Everything visual (colors, radii, spacing, motion) reads from this file.
 * The values are emitted as CSS variables in <head> (see app/layout.tsx) and
 * mapped to Tailwind utilities in styles/globals.css, so changing a value here
 * reskins the whole site. Fonts live next door in styles/fonts.ts because
 * next/font requires them to be declared as module constants.
 *
 * The brand idea is a warm/cool duality:
 *   cool  = the "ice" ramp      (cooling, calm, precision)
 *   warm  = the "ember" ramp    (heating, comfort, urgency)
 *   base  = the "navy" ramp     (trust, night sky)
 *   space = the "paper" ramp    (off-white breathing room)
 */

export const tokens = {
  color: {
    navy: {
      950: "#050914",
      900: "#0A1224",
      800: "#101B34",
      700: "#1A294D",
      600: "#2A3D6B",
      400: "#7183AD",
      200: "#BCC6DC",
    },
    ember: {
      200: "#FFD3BC",
      300: "#FFB088",
      400: "#FF8A4F",
      500: "#FF6B2C",
      600: "#E5531A",
      700: "#BF400B",
    },
    ice: {
      200: "#C9F2FC",
      300: "#9BE7FA",
      400: "#5AD6F5",
      500: "#2EC4F1",
      600: "#0E8FBE",
      700: "#0A6F96",
    },
    paper: {
      50: "#FBF9F4",
      100: "#F6F3EC",
      200: "#ECE7DB",
      300: "#DDD6C6",
    },
    /** The neutral "just right" midpoint of the temperature scale. */
    pearl: "#F4EEE2",
  },

  /**
   * The temperature scale that drives the live accent color.
   * `onDark` is used on navy surfaces, `onLight` on paper surfaces
   * (darker so it keeps WCAG AA contrast with white text).
   */
  temperature: {
    min: 60,
    max: 84,
    initial: 78,
    /** Below `coldBelow` reads as "too cold", above `hotAbove` as "too hot". */
    coldBelow: 69,
    hotAbove: 75,
    onDark: { cool: "#2EC4F1", neutral: "#F4EEE2", warm: "#FF6B2C" },
    onLight: { cool: "#0A6F96", neutral: "#1A294D", warm: "#BF400B" },
  },

  radius: {
    sm: "8px",
    md: "14px",
    lg: "22px",
    xl: "32px",
    "2xl": "44px",
  },

  space: {
    /** Vertical rhythm between page sections. */
    section: "clamp(5rem, 11vw, 10rem)",
    /** Horizontal page gutter. */
    gutter: "clamp(1.25rem, 4.5vw, 4rem)",
    /** Max content width. */
    container: "1360px",
  },

  motion: {
    /** The house easing: fast out, long gentle settle. */
    easeOut: "cubic-bezier(0.16, 1, 0.3, 1)",
    easeInOut: "cubic-bezier(0.65, 0, 0.35, 1)",
    fast: "200ms",
    base: "450ms",
    slow: "900ms",
  },
} as const;

/** Same easing as a Framer Motion / GSAP friendly array. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

/** Flattens the tokens above into CSS custom properties for :root. */
export function tokensToCss(): string {
  const lines: string[] = [];
  const { color, radius, space, motion, temperature } = tokens;

  for (const [ramp, steps] of Object.entries(color)) {
    if (typeof steps === "string") {
      lines.push(`--${ramp}:${steps}`);
    } else {
      for (const [step, value] of Object.entries(steps)) {
        lines.push(`--${ramp}-${step}:${value}`);
      }
    }
  }
  for (const [k, v] of Object.entries(radius)) lines.push(`--r-${k}:${v}`);
  for (const [k, v] of Object.entries(space)) lines.push(`--space-${k}:${v}`);
  lines.push(`--ease-out:${motion.easeOut}`);
  lines.push(`--ease-in-out:${motion.easeInOut}`);
  lines.push(`--dur-fast:${motion.fast}`);
  lines.push(`--dur-base:${motion.base}`);
  lines.push(`--dur-slow:${motion.slow}`);

  // Starting accent (before the visitor touches the thermostat) = warm.
  lines.push(`--accent:${temperature.onDark.warm}`);
  lines.push(`--accent-strong:${temperature.onLight.warm}`);

  return `:root{${lines.join(";")}}`;
}
