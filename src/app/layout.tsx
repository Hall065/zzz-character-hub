import type { Metadata } from "next";
import {
  Space_Grotesk,
  Syne,
  JetBrains_Mono,
  Chakra_Petch,
  Playfair_Display,
} from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { AgentPageTransitionProvider } from "@/components/providers/AgentPageTransition";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import "./globals.css";

const display = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const body = Space_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const agent = Chakra_Petch({
  variable: "--font-agent",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

/** Heavy editorial serif — cinema name plates (DEMARA / ANBY) */
const cinema = Playfair_Display({
  variable: "--font-cinema",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "ZZZ Character Hub",
    template: "%s · ZZZ Character Hub",
  },
  description:
    "Showcase hub for Zenless Zone Zero agents — landing, dossiers, builds, lore.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} ${agent.variable} ${cinema.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <SmoothScroll>
          <AgentPageTransitionProvider>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </AgentPageTransitionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
