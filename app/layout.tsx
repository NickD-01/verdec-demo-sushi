import type { Metadata, Viewport } from "next";
import { Shippori_Mincho, Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { BRAND } from "@/lib/brand";
import { getSettings } from "@/lib/settings";

const bodyFont = Zen_Kaku_Gothic_New({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-geist-sans" });
const displayFont = Shippori_Mincho({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-display" });

async function resolveName(): Promise<string> {
  try {
    return (await getSettings()).restaurantName;
  } catch {
    return BRAND.fallbackName;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const name = await resolveName();
  return {
    title: { default: `${name} | Online afhalen`, template: `%s | ${name}` },
    description: BRAND.metaDescription,
    openGraph: {
      title: `${name} | Online afhalen`,
      description: BRAND.metaDescription,
      type: "website",
      locale: "nl_BE",
    },
  };
}

export const viewport: Viewport = {
  themeColor: BRAND.themeColor,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" suppressHydrationWarning>
      <body className={`${bodyFont.variable} ${displayFont.variable} font-sans`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
