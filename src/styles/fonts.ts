import { Fraunces, Inter } from "next/font/google";

/**
 * BRAND FONTS. Swap these two for any other next/font family to change the
 * typography site-wide. The CSS variables are consumed in styles/globals.css.
 */
export const display = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--ff-display",
  axes: ["opsz", "SOFT"],
  style: ["normal", "italic"],
});

export const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--ff-sans",
});

export const fontVariables = `${display.variable} ${sans.variable}`;
