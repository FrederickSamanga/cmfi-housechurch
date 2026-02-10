"use client"

import { Header } from "./header"
import { BottomNav } from "./bottom-nav"
import { Sidebar } from "./sidebar"
import { cn } from "@/lib/utils"

interface MobileLayoutProps {
  children: React.ReactNode
  className?: string
  hideNav?: boolean
}

function MobileLayout({ children, className, hideNav = false }: MobileLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Mobile header */}
      <div className="md:hidden">
        <Header />
      </div>

      {/* Desktop sidebar */}
      {!hideNav && (
        <div className="hidden md:block">
          <Sidebar />
        </div>
      )}

      {/* Main content */}
      <main
        className={cn(
          // Mobile: header and bottom nav spacing
          "pt-[64px] md:pt-0",
          !hideNav && "pb-[80px] md:pb-0",
          "px-4",
          // Desktop: sidebar offset
          !hideNav && "md:ml-64",
          "md:p-8 md:max-w-4xl",
          className
        )}
      >
        {children}
      </main>

      {/* Mobile bottom nav */}
      {!hideNav && (
        <div className="md:hidden">
          <BottomNav />
        </div>
      )}
    </div>
  )
}

export { MobileLayout }
