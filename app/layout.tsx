import type React from "react"
import "./globals.css"
import type { Metadata } from "next"
import localFont from "next/font/local"
import { siteConfig, defaultOpenGraph, defaultTwitter } from "../lib/seo-config"
import { PostHogProvider } from "../components/PostHogProvider"

// Fonts come from npm, not next/font/google: Google Fonts sometimes returns URLs
// without a file extension, which makes the Next.js build fail at random.
const spaceMono = localFont({
  src: [
    { path: "../node_modules/@fontsource/space-mono/files/space-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/space-mono/files/space-mono-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-space-mono",
})

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  generator: 'Next.js',
  metadataBase: new URL(siteConfig.url),
  openGraph: defaultOpenGraph,
  twitter: defaultTwitter,
  keywords: siteConfig.keywords,
  authors: siteConfig.authors,
  category: siteConfig.category,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta property="og:logo" content={siteConfig.ogImage} key="og-logo" />
      </head>
      <body className={`${spaceMono.variable} ${inter.variable} font-mono`}>
        <PostHogProvider>
          {children}
        </PostHogProvider>
      </body>
    </html>
  )
}
