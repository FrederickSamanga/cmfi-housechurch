"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { MobileLayout } from "@/components/layout"
import { useAuth } from "@/contexts/auth-context"
import { api, MemberListItem, HouseChurch } from "@/lib/api"
import { Users, UserPlus, Church, ChevronRight, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  const { user, isLoading: authLoading } = useAuth()
  const [members, setMembers] = useState<MemberListItem[]>([])
  const [houseChurch, setHouseChurch] = useState<HouseChurch | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [membersData, houseChurchesData] = await Promise.all([
          api.getMembers(),
          api.getHouseChurches(),
        ])
        setMembers(membersData)
        // For house church leaders, show their assigned church
        if (houseChurchesData.length > 0) {
          setHouseChurch(houseChurchesData[0])
        }
      } catch (error) {
        console.error("Failed to load dashboard data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    if (!authLoading && user) {
      loadData()
    }
  }, [authLoading, user])

  if (authLoading || isLoading) {
    return (
      <MobileLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="size-8 animate-spin text-covenant" />
        </div>
      </MobileLayout>
    )
  }

  const activeMembers = members.filter((m) => m.is_active)
  const baptizedCount = members.filter(
    (m) => m.baptism_status !== "None" && m.is_active
  ).length

  return (
    <MobileLayout>
      <div className="py-6 space-y-6">
        {/* Welcome Section */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Welcome, {user?.full_name?.split(" ")[0]}!
          </h1>
          <p className="text-slate-500 mt-1">
            {houseChurch
              ? `Assembly at ${houseChurch.assembly_name}`
              : "House Church Dashboard"}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl p-5 border-2 border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-covenant/10 rounded-xl">
                <Users className="size-6 text-covenant" />
              </div>
            </div>
            <p className="text-3xl font-bold text-slate-900">{activeMembers.length}</p>
            <p className="text-slate-500 text-sm font-medium">Total Members</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border-2 border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-glory/10 rounded-xl">
                <Church className="size-6 text-glory" />
              </div>
            </div>
            <p className="text-3xl font-bold text-slate-900">{baptizedCount}</p>
            <p className="text-slate-500 text-sm font-medium">Baptized</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">Quick Actions</h2>

          <Link href="/members/new">
            <Button size="xl" className="justify-between">
              <span className="flex items-center gap-3">
                <UserPlus className="size-6" />
                Add New Member
              </span>
              <ChevronRight className="size-5" />
            </Button>
          </Link>

          <Link href="/members">
            <Button variant="outline" size="xl" className="justify-between">
              <span className="flex items-center gap-3">
                <Users className="size-6" />
                View All Members
              </span>
              <ChevronRight className="size-5" />
            </Button>
          </Link>
        </div>

        {/* Recent Members */}
        {members.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Recent Members</h2>
              <Link href="/members" className="text-covenant font-medium text-sm">
                View All
              </Link>
            </div>

            <div className="bg-white rounded-2xl border-2 border-slate-200 divide-y divide-slate-100">
              {members.slice(0, 5).map((member) => (
                <Link
                  key={member.id}
                  href={`/members/${member.id}`}
                  className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{member.full_name}</p>
                    <p className="text-slate-500 text-sm">
                      {member.phone_number || "No phone"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        member.baptism_status !== "None"
                          ? "bg-green-100 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {member.baptism_status === "None" ? "Not Baptized" : member.baptism_status}
                    </span>
                    <ChevronRight className="size-5 text-slate-400" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* House Church Info */}
        {houseChurch && (
          <div className="bg-gradient-to-br from-covenant to-blue-800 rounded-2xl p-5 text-white">
            <h3 className="font-bold text-lg mb-2">House Church Info</h3>
            <div className="space-y-2 text-white/90 text-sm">
              <p>
                <span className="text-white/60">Leaders:</span> {houseChurch.leaders || "Not set"}
              </p>
              <p>
                <span className="text-white/60">Treasurers:</span>{" "}
                {houseChurch.treasurers || "Not set"}
              </p>
              {houseChurch.meeting_day && (
                <p>
                  <span className="text-white/60">Meets:</span> {houseChurch.meeting_day}
                  {houseChurch.meeting_time && ` at ${houseChurch.meeting_time}`}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </MobileLayout>
  )
}
