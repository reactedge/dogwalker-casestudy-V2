import { CookieConsent } from "@reactedge/cookie-consent";
import { consentOptions } from "./reactedge/runtime";
import type { Metadata } from "next";
import { siteUrl } from "./site";
import "@/styles/globals.css";
import "@/styles/consent.css";

export const metadata: Metadata = { metadataBase: new URL(siteUrl) };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        {children}
        <CookieConsent {...consentOptions} />
      </body>
    </html>
  );
}
