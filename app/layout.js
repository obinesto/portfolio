import localFont from "next/font/local";
import "./globals.css";
import "./styles.css";
import { ThemeProvider } from "../providers/theme-provider";
import { siteUrl } from "@/lib/site.mjs";

const inter = localFont({
  src: "../assets/fonts/Inter-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});
const robotoMono = localFont({
  src: "../assets/fonts/RobotoMono-latin.woff2",
  weight: "100 700",
  display: "swap",
  variable: "--font-roboto-mono",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Cyprian Obi | Full Stack Engineer",
    template: "%s | Cyprian Obi",
  },
  authors: [{ name: "Cyprian Obi", url: siteUrl }],
  description:
    "Full Stack Engineer in Nigeria, building digital products from early requirements through delivery and continued improvement. Explore selected work and get in touch.",
  openGraph: {
    title: "Cyprian Obi | Full Stack Engineer",
    description:
      "Digital products built with care, from the experience people see to the systems they depend on. Selected work by Cyprian Obi.",
    url: siteUrl,
    locale: "en_NG",
    siteName: "Cyprian Obi",
    type: "website",
    images: [
      {
        url: "/social-preview.png",
        width: 1200,
        height: 630,
        alt: "Cyprian Obi, Full Stack Engineer. Transforming ideas into something people use.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cyprian Obi | Full Stack Engineer",
    description: "Web applications, APIs, and product engineering. Explore my work and get in touch.",
    images: ["/social-preview.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${robotoMono.variable}`}
    >
      <body className={inter.className}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
