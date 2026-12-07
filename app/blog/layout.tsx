/**
 * Shared layout for /blog and every /blog/<slug> post.
 *
 * Posts are written one page.tsx per slug and all render through PageShell,
 * so the reading layout lives here: this wrapper adds a `reading` class on
 * article routes and reading.css restyles the PageShell markup under it.
 * No post file needs to change, and new posts pick it up automatically.
 */
import { Spectral } from "next/font/google";
import { ReadingWrap } from "./ReadingWrap";
import "./reading.css";

const spectral = Spectral({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-reading",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <ReadingWrap fontClass={spectral.variable}>{children}</ReadingWrap>;
}
