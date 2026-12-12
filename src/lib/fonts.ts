import { Alyamama } from "next/font/google";

/**
 * Brand typography for مشتل المونسية.
 * Alyamama — a variable Naskh typeface by Yazeed Omar (Google Fonts, OFL),
 * covering both Arabic and Latin. Weights 300–900 in one variable file.
 *
 * Display: headings, numerals and wordmark (500–800).
 * Body: the same variable family at 400–500 keeps a single, coherent voice.
 */
export const brandFont = Alyamama({
  subsets: ["arabic", "latin"],
  variable: "--font-alyamama",
  display: "swap",
});
