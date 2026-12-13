import { Link } from "react-router-dom"
import { useAppSelector } from "@/app/hooks"
import { roleHome } from "@/routes/RequireAuth"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const ownerFeatures = [
  "List and manage your properties",
  "Track rent payments and dues",
  "Manage tenants and lease agreements",
]

const tenantFeatures = [
  "View your lease and rent details",
  "Pay rent and see payment history",
  "Raise maintenance requests",
]

export default function Home() {
    
  const user = useAppSelector((s) => s.auth.user)

  // Logged-in users see a dashboard shortcut instead of Login
  const ctaLink = user ? roleHome(user.role) : "/login"
  const ctaLabel = user ? "Go to dashboard" : "Login"

  return (
    <div className="min-h-svh flex flex-col">
      {/* Navbar */}
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link to="/" className="text-lg font-semibold">
            RentEase
          </Link>
          <Link to={ctaLink} className={buttonVariants()}>
            {ctaLabel}
          </Link>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 py-20 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Rental management, made simple
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Acme Inc's personal AI helps you cut through the noise, speed up delivery, and stay focused without switching contexts.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link to={ctaLink} className={buttonVariants({ size: "lg" })}>
              {user ? "Open dashboard" : "Get started"}
            </Link>
            <a
              href="#features"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              Learn more
            </a>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl px-4 pb-20">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>For property owners</CardTitle>
                <CardDescription>Stay in control of your rentals.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-2 pl-5 text-sm">
                  {ownerFeatures.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>For tenants</CardTitle>
                <CardDescription>Everything about your home in one place.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-2 pl-5 text-sm">
                  {tenantFeatures.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} RentEase. All rights reserved.
      </footer>
    </div>
  )
}