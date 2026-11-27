import type { Metadata } from "next";
import "./globals.css";
import { SiteProvider } from "@/components/site-context";
export const metadata: Metadata = {
  title: "Cheezy Bites",
  description: "Explore the Cheezy Bites menu, flavors and branches.",
  icons: { icon: "/assets/cheezy-bites-icon.svg" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}
