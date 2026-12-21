import { useEffect } from "react"
import { BrowserRouter, Link, Outlet, Route, Routes, useLocation } from "react-router-dom"
import { SiteFooter } from "@/components/SiteFooter"
import { SiteHeader } from "@/components/SiteHeader"
import { buttonVariants } from "@/components/ui/button"
import { business } from "@/content"
import { ContactPage } from "@/pages/ContactPage"
import { HomePage } from "@/pages/HomePage"
import { PortalDashboardPage } from "@/pages/PortalDashboardPage"
import { PortalLoginPage } from "@/pages/PortalLoginPage"
import { QuotePage } from "@/pages/QuotePage"
import { ServicesPage } from "@/pages/ServicesPage"
import { cn } from "cn"

const titles: Record<string, string> = {
  "/": `${business.name} | Bay Area Painting, Cleaning & Property Care`,
  "/services": `Services | ${business.name}`,
  "/contact": `Contact | ${business.name}`,
  "/quote": `Get a Quote | ${business.name}`,
  "/portal": `Portal | ${business.name}`,
  "/login": `Portal | ${business.name}`,
  "/portal/dashboard": `Portal | ${business.name}`,
}

function Layout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    document.title = titles[pathname] ?? business.name
    // Hash links (e.g. /services#painting) handle their own scrolling.
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" })
  }, [pathname, hash])

  return (
    <div className="min-h-svh bg-background text-foreground">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="content">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}

function NotFound() {
  return (
    <section className="container-site py-24 text-center">
      <p className="kicker justify-center text-brand">404</p>
      <h1 className="font-heading mt-3 text-4xl font-bold">That page isn't here.</h1>
      <p className="text-muted-foreground mt-4">Try the home page, or give us a call.</p>
      <Link to="/" className={cn(buttonVariants({ size: "lg" }), "mt-8 h-11 rounded-full px-5")}>
        Back to home
      </Link>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="quote" element={<QuotePage />} />
          <Route path="portal" element={<PortalLoginPage />} />
          <Route path="login" element={<PortalLoginPage />} />
          <Route path="portal/dashboard" element={<PortalDashboardPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
