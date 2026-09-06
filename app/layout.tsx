import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Jerusha Otieno | Data Scientist, Researcher & Educator",
  description: "Data. Evidence. People. Impact. Explore Jerusha Otieno’s work in data science, research, training, speaking, and career coaching.",
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en"><body>{children}</body></html>;
}
