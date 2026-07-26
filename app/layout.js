import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata = {
  title: "Waseque Arafat | Portfolio",
  description:
    "Full Stack Web Developer specializing in MERN stack, React.js, and modern web applications. Based in Dhaka, Bangladesh.",
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    title: "Waseque Arafat | Portfolio",
    description:
      "Full Stack Web Developer specializing in MERN stack, React.js, and modern web applications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Waseque Arafat | Portfolio",
    description:
      "Full Stack Web Developer specializing in MERN stack, React.js, and modern web applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
