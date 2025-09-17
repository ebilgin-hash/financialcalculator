import "./globals.css";
import { SITE } from "./config/site";
import { Logo } from "./components/Logo";

export const metadata = {
  metadataBase: new URL(SITE.URL),
  title: { default: SITE.NAME, template: "%s – " + SITE.NAME },
  description: SITE.DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE.URL,
    siteName: SITE.NAME,
    title: SITE.NAME,
    description: SITE.DESCRIPTION,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }]
  },
  twitter: { card: "summary_large_image", title: SITE.NAME, description: SITE.DESCRIPTION, images: ["/og-image.jpg"] },
  icons: { icon: "/favicon-32x32.png", apple: "/apple-touch-icon.png" }
};

export default function RootLayout({ children }){
  return (
    <html lang="en">
      <head></head>
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <header className="border bg-white">
          <div className="max-w-6xl mx-auto px-4 py-4"><Logo /></div>
        </header>
        <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
        <footer className="border text-xs text-gray-500">
          <div className="max-w-6xl mx-auto px-4 py-6" style={{display:'flex',flexWrap:'wrap',gap:'12px',alignItems:'center',justifyContent:'space-between'}}>
            <nav style={{display:'flex',gap:'12px',flexWrap:'wrap'}}>
              <a href="/about" className="hover:underline">about us</a>
              <a href="/sitemap" className="hover:underline">sitemap</a>
              <a href="/terms" className="hover:underline">terms of use</a>
              <a href="/privacy" className="hover:underline">privacy policy</a>
            </nav>
            <div>© 2008 - 2025 Calculate Your Finance</div>
          </div>
        </footer>
      </body>
    </html>
  );
}
