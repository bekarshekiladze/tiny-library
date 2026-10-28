import { Lato, Nunito_Sans } from "next/font/google";

export const lato = Lato({
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-lato",
});

export const nunitoSans = Nunito_Sans({
  weight: ["400", "500", "600", "700", "900"],
  subsets: ["latin"],
  variable: "--font-nunito",
});
