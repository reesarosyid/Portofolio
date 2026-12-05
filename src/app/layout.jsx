import "./globals.css";

export const metadata = {
  title: "Portofolio",
  icons: { icon: "/Img/Icon/P.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
