import type { Metadata } from "next"
import { Fraunces, Manrope } from "next/font/google"
import { AntdRegistry } from "@ant-design/nextjs-registry"
import Providers from "./providers"
import Nav from "@/components/Nav"
import "./globals.css"

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
})

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
})

export const metadata: Metadata = {
  title: "Do'kon — onlayn bozor",
  description: "Bozorning savlati, endi onlaynda. Halol narx, tez yetkazib berish.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body className={`${fraunces.variable} ${manrope.variable} antialiased`}>
        <AntdRegistry>
          <Providers>
            <Nav />
            <main className="min-h-[70vh]">{children}</main>
            <footer className="border-t border-line bg-paper-deep/60">
              <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-6 py-10 text-center">
                <div className="font-display text-3xl font-bold">
                  do&apos;kon<span className="text-saffron">·</span>
                </div>
                <p className="text-sm text-ink-soft">Halol savdo, ortiqcha gap yo&apos;q — © 2026</p>
              </div>
            </footer>
          </Providers>
        </AntdRegistry>
      </body>
    </html>
  )
}
