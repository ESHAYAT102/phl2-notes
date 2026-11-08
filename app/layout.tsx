import { RootProvider } from "fumadocs-ui/provider/next";
import "./global.css";
import { NotesSearchDialog } from "@/components/search";
import type { Metadata } from "next";
export const metadata: Metadata = {
  icons: {icon: "/logo.png", apple: "/logo.png"},
  metadataBase: new URL("https://notes.eshayat.com"),
  title: { default: "Next Level Notes", template: "%s | Next Level Notes" },
  description: "Practical notes from the Programming Hero Level 2 course.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><link rel="preload" href="/fonts/83afe278b6a6bb3c-s.p.3a6ba036.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /></head>
      <body className="flex min-h-screen flex-col">
        <RootProvider search={{SearchDialog: NotesSearchDialog}}>{children}</RootProvider>
      </body>
    </html>
  );
}
