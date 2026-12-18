"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef, type ReactNode } from "react"
import SkipLink from "@/components/SkipLink"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import WhatsAppWidget from "@/components/WhatsAppWidget"

export default function SiteLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname().replace(/\/$/, '') || '/'
  const main = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)

  useEffect(() => {
    if (previousPath.current !== pathname && !window.location.hash) main.current?.focus({ preventScroll: true })
    previousPath.current = pathname
  }, [pathname])

  return <>
    <SkipLink />
    <Header key={pathname} pathname={pathname} />
    <main id="main-content" ref={main} tabIndex={-1}>{children}</main>
    <Footer />
    <WhatsAppWidget />
  </>
}