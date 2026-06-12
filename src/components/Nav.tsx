"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Badge, Button } from "antd"
import { ShoppingOutlined } from "@ant-design/icons"
import { cartCount, useCart } from "@/store/cart"
import CartDrawer from "./CartDrawer"

const links = [
  { href: "/", label: "Bozor" },
  { href: "/admin", label: "Admin" },
]

export default function Nav() {
  const pathname = usePathname()
  const items = useCart((s) => s.items)
  const [mounted, setMounted] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)

  useEffect(() => setMounted(true), [])
  const count = mounted ? cartCount(items) : 0

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="font-display text-2xl font-bold tracking-tight text-ink">
            do&apos;kon<span className="text-saffron">·</span>
          </Link>
          <nav className="flex items-center gap-7">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs font-bold uppercase tracking-[0.22em] transition-colors ${
                  pathname === link.href ? "text-saffron" : "text-ink-soft hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Badge count={count} size="small" color="#1e5c44">
            <Button icon={<ShoppingOutlined />} onClick={() => setCartOpen(true)}>
              Savat
            </Button>
          </Badge>
        </div>
      </header>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
