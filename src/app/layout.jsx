import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

const title = "Muhammad Reesa Rosyid | Machine Learning & Quantum ML";
const description = "Machine learning and quantum machine learning research, projects and publications by Muhammad Reesa Rosyid.";

export const metadata = {
  metadataBase: new URL("https://portofolio-rouge-delta.vercel.app"),
  title,
  description,
  icons: { icon: "/Img/Icon/P.png" },
  openGraph: { title, description, url: "/", type: "website", images: ["/Img/Profile/Profile.png"] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="bg-bg font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
