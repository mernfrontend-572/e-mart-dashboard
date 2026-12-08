import { useState } from "react"
import { Link } from "react-router"
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react"
import Container from "@/components/shared/Container"
import { Button } from "@/components/ui/button"

const SHOP_LINKS = [
  { label: "All Products", to: "/products" },
  { label: "New Arrivals", to: "/new-arrivals" },
  { label: "Best Sellers", to: "/best-sellers" },
  { label: "Special Offers", to: "/offers" },
]

const COMPANY_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Dashboard", to: "/dashboard" },
  { label: "Support", to: "/support" },
]

const TRUST_HIGHLIGHTS = [
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Free shipping on orders over $75",
  },
  {
    icon: ShieldCheck,
    title: "Secure Checkout",
    description: "Encrypted payments & buyer protection",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "30-day hassle-free return policy",
  },
]

const Footer = () => {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail("")
  }

  return (
    <footer className="border-t border-border bg-card text-card-foreground">
      {/* Trust strip */}
      <div className="border-b border-border bg-accent/50">
        <Container className="py-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </Container>
      </div>

      {/* Main footer grid */}
      <Container className="py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & contact */}
          <div className="space-y-4 lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                <ShoppingBag className="size-5" />
              </span>
              <span className="text-lg font-bold tracking-tight text-foreground">
                E MART
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Your everyday destination for curated electronics, lifestyle
              essentials, and modern home gear delivered with care.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0 text-primary" />
                <span>240 Commerce Ave, Suite 400</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-primary" />
                <span>+1 (800) 555-0194</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-primary" />
                <span>support@emart.store</span>
              </li>
            </ul>
          </div>

          {/* Shop links */}
          <div className="space-y-3 lg:col-span-2">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Shop
            </h4>
            <ul className="space-y-2.5">
              {SHOP_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div className="space-y-3 lg:col-span-2">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Company
            </h4>
            <ul className="space-y-2.5">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-3 lg:col-span-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Stay Updated
            </h4>
            <p className="text-sm text-muted-foreground">
              Subscribe for early access to seasonal drops, exclusive deals, and
              product updates.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (subscribed) setSubscribed(false)
                }}
                placeholder="Enter your email"
                aria-label="Email address"
                className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
              <Button type="submit" size="lg" className="shrink-0">
                Subscribe
                <ArrowRight className="size-4" />
              </Button>
            </form>
            {subscribed && (
              <p className="text-xs font-medium text-primary">
                Thanks for subscribing to E MART updates!
              </p>
            )}
          </div>
        </div>
      </Container>

      {/* Bottom copyright bar */}
      <div className="border-t border-border bg-muted/40">
        <Container className="flex flex-col items-center justify-between gap-3 py-4 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} E MART. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy" className="transition-colors hover:text-primary">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-primary">
              Terms of Service
            </Link>
            <Link to="/shipping" className="transition-colors hover:text-primary">
              Shipping Info
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  )
}

export default Footer
