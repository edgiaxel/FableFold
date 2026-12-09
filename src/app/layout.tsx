import type { Metadata, Viewport } from "next";
import { Lexend, Newsreader, Source_Sans_3 } from "next/font/google";
import { PREFERENCES_STORAGE_KEY } from "@/lib/reader/preferences";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-literary-serif",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-literary-sans",
  display: "swap",
});

const lexend = Lexend({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-literary-dyslexic",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Fablefold",
    template: "%s | Fablefold",
  },
  description: "A private digital library for long-form fictional stories.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `
(function(){
  try {
    var raw = localStorage.getItem(${JSON.stringify(PREFERENCES_STORAGE_KEY)});
    if (!raw) return;
    var parsed = JSON.parse(raw);
    if (parsed && (parsed.theme === 'light' || parsed.theme === 'dark' || parsed.theme === 'sepia')) {
      document.documentElement.dataset.theme = parsed.theme;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${newsreader.variable} ${sourceSans.variable} ${lexend.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
