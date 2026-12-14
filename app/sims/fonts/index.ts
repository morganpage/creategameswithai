import localFont from "next/font/local";

// Self-hosted (latin subset, variable weight) so builds never fetch from Google Fonts.
// Source: Google Fonts, Fredoka and Nunito, SIL Open Font License 1.1.
export const titleFont = localFont({
  src: "./fredoka-latin.woff2",
  weight: "300 700",
  display: "swap",
  variable: "--ms-title",
});

export const bodyFont = localFont({
  src: "./nunito-latin.woff2",
  weight: "200 1000",
  display: "swap",
  variable: "--ms-body",
});
