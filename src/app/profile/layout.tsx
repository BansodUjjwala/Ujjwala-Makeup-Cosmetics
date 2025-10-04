"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BaggageClaim, Heart, Home, Settings, User } from "lucide-react"

import { cn } from "@/lib/utils"

const navItems = [
  { href: "/profile", label: "Dashboard", icon: User },
  { href: "/profile/orders", label: "Orders", icon: BaggageClaim },
  { href: "/profile/wishlist", label: "Wishlist", icon: Heart },
  { href: "/profile/addresses", label: "Addresses", icon: Home },
  { href: "/profile/settings", label: "Account Settings", icon: Settings },
]

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-headline">My Account</h1>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="md:col-span-1">
          <nav className="flex flex-col space-y-2 p-4 border rounded-lg bg-card sticky top-24">
            {navItems.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </aside>
        <main className="md:col-span-3">
          {children}
        </main>
      </div>
    </div>
  )
}
