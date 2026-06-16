"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useMemo, useState } from "react"
import { Badge, Button, Dropdown, Tag } from "antd"
import type { MenuProps } from "antd"
import { LoginOutlined, LogoutOutlined, MenuOutlined, ShoppingOutlined } from "@ant-design/icons"
import { cartCount, useCart } from "@/store/cart"
import { useAuth } from "./AuthProvider"
import CartDrawer from "./CartDrawer"

export default function Nav() {
  const pathname = usePathname()
  const router = useRouter()
  const items = useCart((s) => s.items)
  const { user, logout } = useAuth()
  const [mounted, setMounted] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)

  useEffect(() => setMounted(true), [])
  const count = mounted ? cartCount(items) : 0

  const links = useMemo(() => {
    const base = [{ href: "/", label: "Bozor" }]
    if (user?.role === "admin") base.push({ href: "/admin", label: "Admin" })
    return base
  }, [user])

  const handleLogout = async () => {
    await logout()
    router.push("/")
    router.refresh()
  }

  const menuItems: MenuProps["items"] = [
    ...links.map((link) => ({
      key: link.href,
      label: <Link href={link.href}>{link.label}</Link>,
    })),
    { type: "divider" as const },
    mounted && user
      ? {
          key: "logout",
          icon: <LogoutOutlined />,
          label: `Chiqish (${user.login})`,
          onClick: handleLogout,
        }
      : {
          key: "login",
          icon: <LoginOutlined />,
          label: <Link href="/login">Kirish</Link>,
        },
  ]

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" className="font-display text-2xl font-bold tracking-tight text-ink">
            do&apos;kon<span className="text-saffron">·</span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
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

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-3 md:flex">
              {mounted && user ? (
                <>
                  <span className="flex items-center gap-2 text-sm text-ink-soft">
                    <span className="font-semibold text-ink">{user.login}</span>
                    {user.role === "admin" && <Tag color="green">admin</Tag>}
                  </span>
                  <Button type="text" icon={<LogoutOutlined />} onClick={handleLogout}>
                    Chiqish
                  </Button>
                </>
              ) : (
                <Link href="/login">
                  <Button type="text" icon={<LoginOutlined />}>
                    Kirish
                  </Button>
                </Link>
              )}
            </div>

            <Badge count={count} size="small" color="#1e5c44">
              <Button icon={<ShoppingOutlined />} onClick={() => setCartOpen(true)}>
                <span className="hidden sm:inline">Savat</span>
              </Button>
            </Badge>

            <Dropdown menu={{ items: menuItems }} trigger={["click"]} placement="bottomRight">
              <Button className="md:hidden" icon={<MenuOutlined />} aria-label="Menyu" />
            </Dropdown>
          </div>
        </div>
      </header>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
