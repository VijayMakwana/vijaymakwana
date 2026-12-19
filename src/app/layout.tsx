import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const displaySans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vijaymakwana-87453.web.app"),
  title: "Vijay Makwana — Senior Mobile Engineer | Android • Flutter • iOS",
  description:
    "Senior Mobile Engineer with 10+ years of experience building, shipping and maintaining production mobile applications across Android, Flutter and iOS.",
  keywords: [
    "Vijay Makwana",
    "Senior Mobile Engineer",
    "Senior Android Engineer",
    "Flutter",
    "iOS",
    "Kotlin",
    "Dart",
    "TypeScript",
    "Jetpack Compose",
    "MethodChannel",
    "Offline-First",
    "Mobile Architecture",
    "AI Agentic Engineering",
    "Abhibus - Ixigo",
  ],
  authors: [{ name: "Vijay Makwana" }],
  openGraph: {
    title: "Vijay Makwana — Senior Mobile Engineer | Android • Flutter • iOS",
    description:
      "10+ Years of Android, Flutter, iOS, and Offline-First Architecture experience.",
    url: "https://vijaymakwana-87453.web.app/",
    siteName: "Vijay Makwana Portfolio",
    images: [
      {
        url: "/assets/vijay_profile.jpg",
        width: 800,
        height: 800,
        alt: "Vijay Makwana",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                if (typeof window !== 'undefined') {
                  try {
                    const origSetAttr = Element.prototype.setAttribute;
                    Element.prototype.setAttribute = function(name, value) {
                      if (name === 'bis_skin_checked' || name === 'bis_register') {
                        return;
                      }
                      return origSetAttr.apply(this, arguments);
                    };
                  } catch (e) {}

                  try {
                    const cleanNodes = () => {
                      document.querySelectorAll('[bis_skin_checked], [bis_register]').forEach(function(el) {
                        el.removeAttribute('bis_skin_checked');
                        el.removeAttribute('bis_register');
                      });
                    };
                    cleanNodes();
                    if (typeof MutationObserver !== 'undefined') {
                      const obs = new MutationObserver(function(mutations) {
                        for (let i = 0; i < mutations.length; i++) {
                          const m = mutations[i];
                          if (m.type === 'attributes' && (m.attributeName === 'bis_skin_checked' || m.attributeName === 'bis_register')) {
                            m.target.removeAttribute(m.attributeName);
                          }
                        }
                      });
                      obs.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['bis_skin_checked', 'bis_register'] });
                    }
                  } catch (e) {}
                }
              })();
            `,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${outfit.variable} ${displaySans.variable} antialiased`}
      >
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
