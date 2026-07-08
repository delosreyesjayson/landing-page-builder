import { Geist, Geist_Mono, Plus_Jakarta_Sans, Inter } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Metadata } from "next"
import { SessionProvider } from "next-auth/react"
import SessionWrapper from "@/components/auth/Sessionwrapper"
import { QueryProvider } from "@/providers/query-provider"
import { Toaster } from "sonner"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })
const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })
const plus_jakarta_sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "Landing Page Builder Admin",
  description: "Landing page builder administration dashboard",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        geist.variable,
        plus_jakarta_sans.variable,
        fontMono.variable,
        inter.variable
      )}
    >
      <body className="flex min-h-full flex-col">
        <QueryProvider>
          <SessionWrapper>
            {/* <ThemeProvider> */}
            <TooltipProvider>{children}</TooltipProvider>
            {/* </ThemeProvider>d */}
          </SessionWrapper>
        </QueryProvider>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  )
}
