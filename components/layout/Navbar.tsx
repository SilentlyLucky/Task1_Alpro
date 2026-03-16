"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useCart } from "@/context/CartContext"

export function Navbar() {
  const { items } = useCart()
  const pathname = usePathname()
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  const navLinks = [
    {
      name: "Home",
      href: "/",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
      ),
    },
    {
      name: "Products",
      href: "/products",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
      ),
    },
    {
      name: "Categories",
      href: "/categories",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
      ),
    },
  ]

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl bg-linear-to-r from-blue-500 to-blue-600 shadow-xl shadow-blue-500/20 rounded-2xl">
      <div className="flex items-center justify-between px-8 py-4">
        
        <Link href="/" className="text-2xl font-black tracking-widest flex items-center group transition-transform duration-300 hover:scale-105">
          <span className="animate-text-gradient drop-shadow-sm">
            ALPROSHOP
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-2 text-lg font-bold tracking-wide">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
            
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`flex items-center gap-2.5 px-5 py-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-white/20 border border-white/40 text-white shadow-sm"
                    : "border border-transparent text-blue-100 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.icon}
                <span>{link.name}</span>
              </Link>
            )
          })}
        </div>

        <div>
          <Link
            href="/cart"
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white px-6 py-2.5 rounded-xl transition-all font-semibold"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="8" cy="21" r="1"/>
              <circle cx="19" cy="21" r="1"/>
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
            </svg>
            <span>Cart</span>
            {totalItems > 0 && (
              <span className="bg-white text-blue-600 px-2 py-0.5 rounded-md text-xs font-bold ml-1 shadow-sm">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  )
}