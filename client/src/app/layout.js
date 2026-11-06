import "./globals.css";
import { DM_Sans, League_Gothic } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const leagueGothic = League_Gothic({
  subsets: ["latin"],
  variable: "--font-league-gothic",
  display: "swap",
});

export const metadata = {
  title: "Tach Roofing",
  description: "an art by nornetics",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${leagueGothic.variable}`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
