"use client"

import { useState } from "react"
import Image from "next/image"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2, Eye, EyeOff, AlertCircle } from "lucide-react"

export default function LoginPage() {
  const { login, isLoading, error } = useAuth()
  const [phoneNumber, setPhoneNumber] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [localError, setLocalError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLocalError(null)

    if (!phoneNumber.trim()) {
      setLocalError("Phone number is required")
      return
    }

    if (!password) {
      setLocalError("Password is required")
      return
    }

    try {
      await login(phoneNumber, password)
    } catch {
      // Error handled by auth context
    }
  }

  const displayError = localError || error

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Desktop branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-covenant via-covenant to-blue-800 relative overflow-hidden flex-col justify-center items-center p-12">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/5 rounded-full" />

        <div className="relative z-10 text-center">
          <div className="p-2 bg-white/10 rounded-3xl backdrop-blur-sm inline-block mb-8">
            <Image
              src="/CMFI.png"
              alt="CMFI Logo"
              width={120}
              height={120}
              className="rounded-2xl"
              priority
            />
          </div>

          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">House Church</h1>
          <p className="text-white/80 text-lg font-medium mb-12">Register Management System</p>

          <div className="max-w-md mx-auto">
            <p className="text-white/80 text-lg italic leading-relaxed">
              &ldquo;And they continued steadfastly in the apostles&apos; doctrine and fellowship, in{" "}
              <span className="text-glory font-bold not-italic">breaking of bread</span>, and in prayers.&rdquo;
            </p>
            <p className="text-white/60 text-sm font-medium mt-4">— Acts 2:42</p>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex flex-col bg-gradient-to-b from-slate-50 to-white lg:bg-white">
        {/* Mobile Header */}
        <div className="lg:hidden bg-gradient-to-br from-covenant via-covenant to-blue-800 py-10 px-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="flex flex-col items-center gap-4 relative z-10">
            <div className="p-1 bg-white/10 rounded-2xl backdrop-blur-sm">
              <Image
                src="/CMFI.png"
                alt="CMFI Logo"
                width={80}
                height={80}
                className="rounded-xl"
                priority
              />
            </div>
            <div className="text-center">
              <h1 className="text-2xl font-bold text-white tracking-tight">House Church</h1>
              <p className="text-white/80 text-sm font-medium">Register Management</p>
            </div>
          </div>

          <div className="mt-6 text-center relative z-10 max-w-xs mx-auto">
            <p className="text-white/80 text-sm italic leading-relaxed">
              &ldquo;And they continued steadfastly in the apostles&apos; doctrine and fellowship, in{" "}
              <span className="text-glory font-bold not-italic">breaking of bread</span>, and in prayers.&rdquo;
            </p>
            <p className="text-white/60 text-xs font-medium mt-2">— Acts 2:42</p>
          </div>
        </div>

        {/* Form Section */}
        <div className="flex-1 flex flex-col justify-center px-6 py-8 lg:px-16 lg:py-12">
          <div className="w-full max-w-sm mx-auto lg:max-w-md">
            {/* Desktop Welcome */}
            <div className="hidden lg:block mb-10">
              <h2 className="text-3xl font-bold text-slate-900">Welcome Back</h2>
              <p className="text-slate-500 mt-2 text-lg">Sign in to manage your house church</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="phoneNumber" className="block text-sm font-semibold text-slate-900">
                  Phone Number
                </label>
                <Input
                  id="phoneNumber"
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="e.g. 0771234567"
                  autoComplete="tel"
                  autoFocus
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-semibold text-slate-900">
                  Password
                </label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    disabled={isLoading}
                    className="pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 transition-colors p-1"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                  </button>
                </div>
              </div>

              {displayError && (
                <div className="bg-red-50 border-2 border-red-600 rounded-lg p-4 flex items-start gap-3">
                  <AlertCircle className="size-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-red-600 font-medium">{displayError}</p>
                </div>
              )}

              <Button type="submit" size="xl" disabled={isLoading} className="mt-8">
                {isLoading ? (
                  <>
                    <Loader2 className="size-5 animate-spin" />
                    Signing In...
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>

            <p className="text-center text-sm text-slate-500 mt-8">
              Contact your leader if you need an account.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
