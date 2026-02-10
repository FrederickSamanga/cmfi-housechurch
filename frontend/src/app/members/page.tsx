"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { MobileLayout } from "@/components/layout"
import { api, MemberListItem } from "@/lib/api"
import { Input } from "@/components/ui/input"
import { Search, ChevronRight, Loader2, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function MembersPage() {
  const [members, setMembers] = useState<MemberListItem[]>([])
  const [filteredMembers, setFilteredMembers] = useState<MemberListItem[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadMembers = async () => {
      try {
        const data = await api.getMembers()
        setMembers(data)
        setFilteredMembers(data)
      } catch (error) {
        console.error("Failed to load members:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadMembers()
  }, [])

  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredMembers(members)
      return
    }

    const query = searchQuery.toLowerCase()
    const filtered = members.filter(
      (m) =>
        m.full_name.toLowerCase().includes(query) ||
        m.phone_number?.toLowerCase().includes(query)
    )
    setFilteredMembers(filtered)
  }, [searchQuery, members])

  if (isLoading) {
    return (
      <MobileLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="size-8 animate-spin text-covenant" />
        </div>
      </MobileLayout>
    )
  }

  return (
    <MobileLayout>
      <div className="py-6 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">Members</h1>
          <span className="text-slate-500 font-medium">{members.length} total</span>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-slate-400" />
          <Input
            type="search"
            placeholder="Search by name or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12"
          />
        </div>

        {/* Members List */}
        {filteredMembers.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-500 mb-4">
              {searchQuery ? "No members found" : "No members yet"}
            </p>
            {!searchQuery && (
              <Link href="/members/new">
                <Button>
                  <UserPlus className="size-5" />
                  Add First Member
                </Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border-2 border-slate-200 divide-y divide-slate-100">
            {filteredMembers.map((member) => (
              <Link
                key={member.id}
                href={`/members/${member.id}`}
                className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-slate-900 truncate">
                    {member.full_name}
                  </p>
                  <p className="text-slate-500 text-sm">
                    {member.phone_number || "No phone number"}
                  </p>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                      member.baptism_status !== "None"
                        ? "bg-green-100 text-green-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {member.baptism_status === "None"
                      ? "Not Baptized"
                      : member.baptism_status === "Water & Holy Spirit"
                      ? "Both"
                      : member.baptism_status}
                  </span>
                  <ChevronRight className="size-5 text-slate-400 flex-shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Floating Add Button (Mobile) */}
        <Link
          href="/members/new"
          className="fixed bottom-24 right-4 md:hidden z-40"
        >
          <Button size="icon" className="size-14 rounded-full shadow-lg">
            <UserPlus className="size-6" />
          </Button>
        </Link>
      </div>
    </MobileLayout>
  )
}
