"use client"

import Image from "next/image"
import { useAuth } from "@/contexts/auth-context"

function Header() {
  const { user } = useAuth()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-covenant text-white">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <Image
            src="/CMFI.png"
            alt="CMFI"
            width={40}
            height={40}
            className="rounded-lg"
          />
          <div>
            <h1 className="font-bold text-lg leading-tight">House Church</h1>
            <p className="text-white/70 text-xs">
              {user?.full_name || "Register"}
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}

export { Header }
