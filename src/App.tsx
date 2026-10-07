import { Hero } from "@/components/Hero"
import { Process } from "@/components/Process"
import { Services } from "@/components/Services"
import { SiteFooter } from "@/components/SiteFooter"
import { SiteHeader } from "@/components/SiteHeader"
import { VisitForm } from "@/components/VisitForm"

export default function App() {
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
        <Hero />
        <Services />
        <Process />
        <VisitForm />
      </main>
      <SiteFooter />
    </div>
  )
}
