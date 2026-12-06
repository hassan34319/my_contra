import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "@fontsource-variable/newsreader";
import "./globals.css";
import { site } from "@/lib/site";
import Analytics from "@/components/Analytics";

const homeTitle = "Hassan Iqbal | Full-Stack & AI Developer for Startup Founders";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: homeTitle, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    title: homeTitle,
    description: site.description,
    url: "/",
    images: [{ url: "/work/nestlink-1.webp", width: 1400, height: 1050, alt: "Products built by Hassan Iqbal" }],
  },
  twitter: { card: "summary_large_image", title: homeTitle, description: site.description },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="top-band">
          <header className="wrap top">
            <Link href="/" className="name">
              {site.name}
            </Link>
            <nav aria-label="Main">
              <Link href="/rebuild">Rebuilds</Link>
              <Link href="/ai-agents">AI agents</Link>
              <Link href="/full-stack">Full-stack</Link>
              <Link href="/work">All work</Link>
              <Link href="/writing">Writing</Link>
              <a className="cta" href={site.cal}>
                Book a call
              </a>
            </nav>
          </header>
        </div>
        <main>{children}</main>
        <footer className="foot">
          <div className="wrap">
            <span>
              {site.name}. {site.role}. {site.location}.
            </span>
            <nav aria-label="Elsewhere">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.contra}>Contra</a>
              <a href={site.linkedin}>LinkedIn</a>
              <Link href="/contact">Contact</Link>
            </nav>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
