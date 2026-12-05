import { Geist, Geist_Mono } from "next/font/google";
import profile from "../data/dataProfile.json";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

const title = `${profile.name} | ${profile.headline.replace(/\.$/, "")}`;
const description = profile.intro;

export const metadata = {
  metadataBase: new URL("https://reesarrosyid-portofolio.vercel.app"),
  title,
  description,
  icons: { icon: "/Img/Icon/P.png" },
  openGraph: { title, description, url: "/", type: "website", images: profile.photo ? [profile.photo] : [] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="bg-bg font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
