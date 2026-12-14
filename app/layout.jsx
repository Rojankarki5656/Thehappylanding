import { Instrument_Serif, Manrope, DM_Mono } from "next/font/google";
import "./globals.css";

const display = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });
const mono = DM_Mono({ weight: ["400", "500"], subsets: ["latin"], variable: "--font-mono" });

export const metadata = {
  title: "The Happy Landing | Pub and restaurant, Eglinton",
  description: "Good food, cold pints and a warm welcome on Main Street, Eglinton, Co. Londonderry.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
