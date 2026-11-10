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
      <head>
        <link rel="preload" href="/fonts/83afe278b6a6bb3c-s.p.3a6ba036.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <!-- Privacy-friendly analytics by Plausible -->
        <script
          async
          src="https://plausible.eshayat.com/js/pa-masNAe8b9xR1z_PdUYjqM.js"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init()`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <RootProvider search={{SearchDialog: NotesSearchDialog}}>{children}</RootProvider>
      </body>
    </html>
  );
}
