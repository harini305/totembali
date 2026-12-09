import localFont from "next/font/local";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/components.css";
import "@/styles/pages.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FooterFit from "@/components/FooterFit";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Motion from "@/components/Motion";

// Both faces come from the logo: Della Respira (the TOTEM wordmark) + Roboto Condensed (SURF & YOGA SPIRIT)
const della = localFont({
  src: [{ path: "../fonts/della-respira-latin-400-normal.woff2", weight: "400", style: "normal" }],
  variable: "--font-della",
  display: "swap",
});
const robotoC = localFont({
  src: [{ path: "../fonts/roboto-condensed-latin-wght-normal.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-roboto-c",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://totembali.vercel.app"),
  title: {
    default: "Totem Bali | Surf & Yoga Retreat in Balangan, South Bali",
    template: "%s | Totem Bali",
  },
  description:
    "Surf & yoga weeks in Balangan, South Bali: Monday to Monday, up to 10 guests, daily surf lessons, yoga in a bamboo shala, breakfast and lunch. Room only and private hire too.",
  openGraph: {
    type: "website",
    siteName: "Totem Bali",
    images: [{ url: "/images/hero-pool.webp", width: 1600, height: 1067, alt: "Totem's pool and garden under the bamboo shala roof" }],
  },
};

export const viewport = { themeColor: "#a64c3a" };

const prePaint = `
document.documentElement.classList.add('js');
try{history.scrollRestoration='manual'}catch(e){}
setTimeout(function(){if(!window.__totemMotion){document.documentElement.classList.remove('js')}},2500);
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${della.variable} ${robotoC.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: prePaint }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FooterFit />
        <WhatsAppFloat />
        <Motion />
      </body>
    </html>
  );
}
