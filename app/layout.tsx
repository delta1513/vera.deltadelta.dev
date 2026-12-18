import type { Metadata } from "next";
import "./globals.css";
import { DEFAULT_WALLPAPER, wallpaperBootScript, wallpaperCss } from "./wallpapers";

export const metadata: Metadata = {
  title: "Vera's apps",
  description: "vera.deltadelta.dev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-wallpaper={DEFAULT_WALLPAPER} data-tone="dark" data-photo="0" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: wallpaperBootScript() }} />
        <style dangerouslySetInnerHTML={{ __html: wallpaperCss() }} />
      </head>
      <body>
        <div className="wallpaper-layer" aria-hidden="true" />
        <div className="wallpaper-shade" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
