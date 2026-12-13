import { Link } from "react-router-dom"
import { useAppSelector } from "@/app/hooks"
import { roleHome } from "@/routes/RequireAuth"
import { buttonVariants } from "@/components/ui/button"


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
            Rental Service
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Acme Inc's personal AI helps you cut through the noise, speed up delivery, and stay focused without switching contexts.
          </p>
          <Link to={ctaLink} className={buttonVariants()}>
            {ctaLabel}
          </Link>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} RentEase. All rights reserved.
      </footer>
    </div>
  )
}