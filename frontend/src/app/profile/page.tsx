"use client"

import { MobileLayout } from "@/components/layout"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { User, Phone, Shield, Church, LogOut, Loader2 } from "lucide-react"

export default function ProfilePage() {
  const { user, logout, isLoading } = useAuth()

  if (isLoading) {
    return (
      <MobileLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="size-8 animate-spin text-covenant" />
        </div>
      </MobileLayout>
    )
  }

  const getRoleLabel = (role?: string) => {
    switch (role) {
      case "admin":
        return "Administrator"
      case "provincial":
        return "Provincial Leader"
      case "locality":
        return "Locality Leader"
      case "housechurch":
        return "House Church Leader"
      default:
        return role
    }
  }

  return (
    <MobileLayout>
      <div className="py-6 space-y-6">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center size-20 bg-covenant/10 rounded-full mb-4">
            <User className="size-10 text-covenant" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">{user?.full_name}</h1>
          <p className="text-slate-500">{getRoleLabel(user?.role)}</p>
        </div>

        {/* Account Information */}
        <div className="bg-white rounded-2xl border-2 border-slate-200 divide-y divide-slate-100">
          <div className="p-4">
            <h3 className="font-bold text-slate-900">Account Information</h3>
          </div>

          <div className="p-4 flex items-center gap-4">
            <div className="p-2 bg-slate-100 rounded-xl">
              <Phone className="size-5 text-slate-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Phone Number</p>
              <p className="font-medium text-slate-900">{user?.phone_number}</p>
            </div>
          </div>

          <div className="p-4 flex items-center gap-4">
            <div className="p-2 bg-slate-100 rounded-xl">
              <Shield className="size-5 text-slate-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Role</p>
              <p className="font-medium text-slate-900">{getRoleLabel(user?.role)}</p>
            </div>
          </div>

          {user?.house_church && (
            <div className="p-4 flex items-center gap-4">
              <div className="p-2 bg-slate-100 rounded-xl">
                <Church className="size-5 text-slate-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Assigned House Church</p>
                <p className="font-medium text-slate-900">{user.house_church}</p>
              </div>
            </div>
          )}
        </div>

        {/* App Info */}
        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4">
          <h3 className="font-bold text-slate-900 mb-3">About</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">App Version</span>
              <span className="font-medium text-slate-900">1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Organization</span>
              <span className="font-medium text-slate-900">CMFI Zimbabwe</span>
            </div>
          </div>
        </div>

        {/* Sign Out */}
        <Button
          variant="outline"
          size="xl"
          className="text-red-600 border-red-200 hover:bg-red-50"
          onClick={() => logout()}
        >
          <LogOut className="size-5" />
          Sign Out
        </Button>
      </div>
    </MobileLayout>
  )
}
