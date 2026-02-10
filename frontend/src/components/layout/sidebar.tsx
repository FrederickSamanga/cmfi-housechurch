"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAuth } from "@/contexts/auth-context"
import { Home, Users, UserPlus, User, LogOut, Church, MapPin } from "lucide-react"

const navItems = [
  { href: "/", label: "Dashboard", icon: Home, exact: true },
  { href: "/members", label: "Members", icon: Users, exact: false },
  { href: "/members/new", label: "Add Member", icon: UserPlus, exact: true },
]

// Admin/Leader only items
const adminItems = [
  { href: "/house-churches", label: "House Churches", icon: Church, exact: false },
  { href: "/localities", label: "Localities", icon: MapPin, exact: false },
]

function Sidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  const isAdmin = user?.role === 'admin' || user?.role === 'provincial' || user?.role === 'locality'

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-slate-200 flex flex-col z-50">
      {/* Header */}
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <Image
            src="/CMFI.png"
            alt="CMFI"
            width={48}
            height={48}
            className="rounded-xl"
          />
          <div>
            <h1 className="font-bold text-lg text-slate-900">House Church</h1>
            <p className="text-slate-500 text-sm">CMFI Zimbabwe</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href)
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-colors",
                isActive
                  ? "bg-covenant text-white"
                  : "text-slate-700 hover:bg-slate-100"
              )}
            >
              <Icon className="size-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}

        {/* Admin items */}
        {isAdmin && (
          <>
            <div className="pt-4 pb-2">
              <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Management
              </p>
            </div>
            {adminItems.map((item) => {
              const isActive = item.exact
                ? pathname === item.href
                : pathname.startsWith(item.href)
              const Icon = item.icon

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-colors",
                    isActive
                      ? "bg-covenant text-white"
                      : "text-slate-700 hover:bg-slate-100"
                  )}
                >
                  <Icon className="size-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              )
            })}
          </>
        )}
      </nav>

      {/* User section */}
      <div className="p-4 border-t border-slate-200">
        <Link
          href="/profile"
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl transition-colors mb-2",
            pathname === "/profile"
              ? "bg-covenant text-white"
              : "text-slate-700 hover:bg-slate-100"
          )}
        >
          <User className="size-5" />
          <div className="flex-1 min-w-0">
            <p className="font-medium truncate">{user?.full_name}</p>
            <p className={cn(
              "text-xs truncate",
              pathname === "/profile" ? "text-white/70" : "text-slate-500"
            )}>
              {user?.role === 'housechurch' ? 'House Church Leader' : user?.role}
            </p>
          </div>
        </Link>

        <button
          onClick={() => logout()}
          className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-red-600 hover:bg-red-50 w-full"
        >
          <LogOut className="size-5" />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  )
}

export { Sidebar }
