"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Home, Users, UserPlus, User } from "lucide-react"

const navItems = [
  {
    href: "/",
    label: "Home",
    icon: Home,
    exact: true,
  },
  {
    href: "/members",
    label: "Members",
    icon: Users,
    exact: false,
  },
  {
    href: "/members/new",
    label: "Add",
    icon: UserPlus,
    exact: true,
  },
  {
    href: "/profile",
    label: "Profile",
    icon: User,
    exact: true,
  },
]

function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t-2 border-slate-200 px-2 pb-safe">
      <div className="flex items-center justify-around">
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
                "flex flex-col items-center justify-center",
                "min-w-[72px] py-3 px-2",
                "transition-colors relative",
                isActive
                  ? "text-covenant"
                  : "text-slate-500 hover:text-slate-900"
              )}
            >
              <Icon className={cn("size-7 mb-1", isActive && "stroke-[2.5]")} />
              <span className={cn("text-xs font-medium", isActive && "font-bold")}>
                {item.label}
              </span>
              {isActive && (
                <div className="absolute bottom-0 w-12 h-1 bg-glory rounded-t-full" />
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

export { BottomNav }
