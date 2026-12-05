import { Geist, Geist_Mono } from "next/font/google";
import profile from "../data/dataProfile.json";
import { SITE_URL } from "../lib/site.mjs";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

const title = `${profile.name} | ${profile.headline.replace(/\.$/, "")}`;
const description = profile.intro;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  openGraph: { title, description, url: "/", type: "website", images: profile.photo ? [profile.photo] : [] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="overflow-x-clip bg-bg font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
