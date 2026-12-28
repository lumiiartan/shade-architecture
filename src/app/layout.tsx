import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import { Footer } from "@/components/Footer";
import { RouteSettler } from "@/components/Go";
import { Nav } from "@/components/Nav";
import { Reveals } from "@/components/Reveals";
import { T } from "@/components/T";
import og from "@/assets/projects/house-06/hill-dusk.jpg";
import { projects } from "@/content/projects";
import { studio } from "@/content/studio";
import "./globals.css";

/* Sora is the typeface the studio already uses on its project covers. */
const sora = Sora({ subsets: ["latin", "latin-ext"], variable: "--font-sora", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(studio.url),
  title: { default: "SHADE Architecture | Architecture studio in Prishtinë, Kosovo", template: "%s | SHADE Architecture" },
  description: studio.description,
  openGraph: { type: "website", siteName: studio.name, locale: "en", images: [{ url: og.src, width: og.width, height: og.height, alt: "House 06 in Prizren at dusk" }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [{ color: "#121315" }],
};

/**
 * Runs before first paint. Uses the visitor's choice if there is one; otherwise the site
 * opens in the light Prishtinë has right now (day while the sun is up, dusk once it has set).
 */
const boot = `(()=>{const h=document.documentElement;h.classList.add('js');try{if(sessionStorage.getItem('shade-seen'))h.classList.add('seen');if(localStorage.getItem('shade-lang')==='sq')h.lang='sq';}catch(e){}let l;try{l=localStorage.getItem('shade-light')}catch(e){}if(!l){const r=Math.PI/180,d=Date.now()/864e5+2440587.5-2451545,g=(357.529+.98560028*d)*r,L=(280.459+.98564736*d+1.915*Math.sin(g)+.02*Math.sin(2*g))*r,e=23.439*r,D=Math.asin(Math.sin(e)*Math.sin(L)),A=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L)),H=(((18.697374558+24.06570982441908*d)%24)*15+21.1655)*r-A,p=42.6629*r;l=Math.sin(p)*Math.sin(D)+Math.cos(p)*Math.cos(D)*Math.cos(H)>0?'day':'dusk'}h.dataset.light=l})()`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: studio.name,
  url: studio.url,
  slogan: studio.tagline,
  description: studio.description,
  telephone: studio.tel,
  foundingDate: String(studio.founded),
  founder: { "@type": "Person", name: studio.founder, jobTitle: "Architect" },
  address: { "@type": "PostalAddress", addressLocality: studio.city, addressCountry: "XK" },
  areaServed: ["Kosovo", "Germany"],
  sameAs: studio.social.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sora.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="label fixed top-3 left-3 z-50 -translate-y-24 bg-ink px-4 py-3 text-paper transition-transform focus:translate-y-0"><T en="Skip to content" sq="Kalo te përmbajtja" /></a>
        <Nav count={projects.length} />
        <main id="main">{children}</main>
        <Footer />
        <RouteSettler />
        <Reveals />
      </body>
    </html>
  );
}
