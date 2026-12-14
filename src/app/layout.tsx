import type { Metadata } from "next";
import "./globals.css";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { getSiteSettings } from "@/lib/cms";
import { BRAND } from "@/data/portfolio";

export async function generateMetadata(): Promise<Metadata> {
  const settings = getSiteSettings();
  const baseUrl = (settings.site_url || "https://winnerjit.com").replace(/\/$/, "");

  const otherMeta: Record<string, string> = {};
  if (settings.bing_verification) {
    otherMeta["msvalidate.01"] = settings.bing_verification;
  }

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: "Winnerjit Singh Rathor — AI & Business Technology Strategist",
      template: "%s | Winnerjit Singh Rathor",
    },
    description:
      "Winnerjit Singh Rathor helps businesses and founders solve complex challenges through AI strategy, intelligent automation, technology consulting and product innovation.",
    keywords: [
      "Winnerjit Singh Rathor",
      "Winnerjit Rathor",
      "AI Strategy Consultant",
      "AI & Business Technology Strategist",
      "AI Business Consultant",
      "Business Technology Consultant",
      "AI Transformation Consultant",
      "Business Automation Consultant",
      "Product Innovation Consultant",
      "Waho Innovations",
    ],
    verification: settings.gsc_verification
      ? { google: settings.gsc_verification }
      : undefined,
    other: Object.keys(otherMeta).length > 0 ? otherMeta : undefined,
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "Winnerjit Singh Rathor",
      title: "Winnerjit Singh Rathor — AI & Business Technology Strategist",
      description:
        "I solve business problems. Technology is how I do it. AI strategy, technology consulting, and product innovation.",
    },
    twitter: {
      card: "summary_large_image",
      title: "Winnerjit Singh Rathor — AI & Business Technology Strategist",
      description:
        "I solve business problems. Technology is how I do it.",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = getSiteSettings();
  const baseUrl = (settings.site_url || "https://winnerjit.com").replace(/\/$/, "");

  const sameAs = [
    settings.linkedin_url,
    settings.x_url,
    settings.github_url,
  ].filter(Boolean);

  const globalSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: BRAND.name,
        jobTitle: BRAND.title,
        url: baseUrl,
        worksFor: {
          "@type": "Organization",
          name: BRAND.company,
        },
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        name: `${BRAND.name} — ${BRAND.title}`,
        url: baseUrl,
      },
      {
        "@type": "Organization",
        name: BRAND.company,
        slogan: "Where Innovation Meets Intelligent Growth.",
        founder: {
          "@type": "Person",
          name: BRAND.name,
        },
      },
      {
        "@type": "ProfessionalService",
        name: `${BRAND.name} Consulting`,
        description:
          "AI strategy, business transformation, technology consulting, founder advisory, and product innovation.",
        provider: {
          "@type": "Person",
          name: BRAND.name,
        },
        url: baseUrl,
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema) }}
        />
      </head>
      <body className="min-h-screen bg-pure-white text-midnight-navy antialiased selection:bg-royal-blue/15 selection:text-royal-blue">
        <AnalyticsScripts
          ga4Id={settings.ga4_measurement_id}
          gtmId={settings.gtm_id}
        />
        <LoadingScreen />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
