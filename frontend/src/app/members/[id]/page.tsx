"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { MobileLayout } from "@/components/layout"
import { api, Member } from "@/lib/api"
import { Button } from "@/components/ui/button"
import {
  ArrowLeft,
  Loader2,
  Edit,
  Phone,
  MapPin,
  Calendar,
  User,
  Droplets,
  Flame,
  CreditCard,
  Trash2,
} from "lucide-react"

export default function MemberDetailPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string

  const [member, setMember] = useState<Member | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isDeleting, setIsDeleting] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  useEffect(() => {
    const loadMember = async () => {
      try {
        const data = await api.getMember(id)
        setMember(data)
      } catch (error) {
        console.error("Failed to load member:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadMember()
  }, [id])

  const handleDelete = async () => {
    setIsDeleting(true)
    try {
      await api.updateMember(id, { is_active: false } as never)
      router.push("/members")
    } catch (error) {
      console.error("Failed to delete member:", error)
      setIsDeleting(false)
    }
  }

  if (isLoading) {
    return (
      <MobileLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="size-8 animate-spin text-covenant" />
        </div>
      </MobileLayout>
    )
  }

  if (!member) {
    return (
      <MobileLayout>
        <div className="py-6 text-center">
          <p className="text-slate-500 mb-4">Member not found</p>
          <Link href="/members">
            <Button variant="outline">Back to Members</Button>
          </Link>
        </div>
      </MobileLayout>
    )
  }

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "Not set"
    return new Date(dateStr).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  return (
    <MobileLayout>
      <div className="py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/members"
              className="p-2 -ml-2 rounded-xl hover:bg-slate-100 transition-colors"
            >
              <ArrowLeft className="size-6 text-slate-700" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{member.full_name}</h1>
              <p className="text-slate-500 text-sm">{member.house_church_name}</p>
            </div>
          </div>
          <Link href={`/members/${id}/edit`}>
            <Button variant="outline" size="icon">
              <Edit className="size-5" />
            </Button>
          </Link>
        </div>

        {/* Baptism Status Card */}
        <div className="bg-gradient-to-br from-covenant to-blue-800 rounded-2xl p-5 text-white">
          <h3 className="font-bold text-lg mb-4">Baptism Status</h3>
          <div className="flex gap-4">
            <div
              className={`flex-1 p-4 rounded-xl ${
                member.baptism_water ? "bg-white/20" : "bg-white/5"
              }`}
            >
              <Droplets
                className={`size-8 mb-2 ${member.baptism_water ? "text-white" : "text-white/40"}`}
              />
              <p className="font-medium">Water</p>
              <p className="text-sm text-white/70">
                {member.baptism_water ? "Baptized" : "Not yet"}
              </p>
            </div>
            <div
              className={`flex-1 p-4 rounded-xl ${
                member.baptism_spirit ? "bg-white/20" : "bg-white/5"
              }`}
            >
              <Flame
                className={`size-8 mb-2 ${member.baptism_spirit ? "text-white" : "text-white/40"}`}
              />
              <p className="font-medium">Holy Spirit</p>
              <p className="text-sm text-white/70">
                {member.baptism_spirit ? "Baptized" : "Not yet"}
              </p>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="bg-white rounded-2xl border-2 border-slate-200 divide-y divide-slate-100">
          <div className="p-4">
            <h3 className="font-bold text-slate-900 mb-3">Personal Information</h3>
          </div>

          <div className="p-4 flex items-center gap-4">
            <div className="p-2 bg-slate-100 rounded-xl">
              <Calendar className="size-5 text-slate-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Date of Birth</p>
              <p className="font-medium text-slate-900">
                {formatDate(member.date_of_birth)}
                {member.age && ` (${member.age} years)`}
              </p>
            </div>
          </div>

          <div className="p-4 flex items-center gap-4">
            <div className="p-2 bg-slate-100 rounded-xl">
              <User className="size-5 text-slate-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Gender</p>
              <p className="font-medium text-slate-900">{member.gender || "Not set"}</p>
            </div>
          </div>

          <div className="p-4 flex items-center gap-4">
            <div className="p-2 bg-slate-100 rounded-xl">
              <CreditCard className="size-5 text-slate-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">ID Number</p>
              <p className="font-medium text-slate-900">{member.id_number || "Not set"}</p>
            </div>
          </div>

          {member.disciple_maker && (
            <div className="p-4 flex items-center gap-4">
              <div className="p-2 bg-slate-100 rounded-xl">
                <User className="size-5 text-slate-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Disciple Maker</p>
                <p className="font-medium text-slate-900">{member.disciple_maker}</p>
              </div>
            </div>
          )}
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-2xl border-2 border-slate-200 divide-y divide-slate-100">
          <div className="p-4">
            <h3 className="font-bold text-slate-900 mb-3">Contact Information</h3>
          </div>

          <div className="p-4 flex items-center gap-4">
            <div className="p-2 bg-slate-100 rounded-xl">
              <Phone className="size-5 text-slate-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-slate-500">Phone Number</p>
              <p className="font-medium text-slate-900">
                {member.phone_number || "Not set"}
              </p>
            </div>
            {member.phone_number && (
              <a
                href={`tel:${member.phone_number}`}
                className="p-2 bg-covenant/10 rounded-xl"
              >
                <Phone className="size-5 text-covenant" />
              </a>
            )}
          </div>

          <div className="p-4 flex items-start gap-4">
            <div className="p-2 bg-slate-100 rounded-xl">
              <MapPin className="size-5 text-slate-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Physical Address</p>
              <p className="font-medium text-slate-900">
                {member.physical_address || "Not set"}
              </p>
            </div>
          </div>
        </div>

        {/* Membership Info */}
        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4">
          <h3 className="font-bold text-slate-900 mb-3">Membership</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Date Joined</span>
              <span className="font-medium text-slate-900">
                {formatDate(member.date_joined)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Status</span>
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  member.is_active
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {member.is_active ? "Active" : "Inactive"}
              </span>
            </div>
          </div>
        </div>

        {/* Delete Section */}
        <div className="bg-white rounded-2xl border-2 border-red-200 p-4">
          <h3 className="font-bold text-red-600 mb-2">Danger Zone</h3>
          <p className="text-sm text-slate-500 mb-4">
            Remove this member from the house church. This action can be undone.
          </p>

          {!showDeleteConfirm ? (
            <Button
              variant="outline"
              className="text-red-600 border-red-200 hover:bg-red-50"
              onClick={() => setShowDeleteConfirm(true)}
            >
              <Trash2 className="size-5" />
              Remove Member
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => setShowDeleteConfirm(false)}
                disabled={isDeleting}
              >
                Cancel
              </Button>
              <Button
                className="bg-red-600 hover:bg-red-700"
                onClick={handleDelete}
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <Loader2 className="size-5 animate-spin" />
                ) : (
                  "Confirm Remove"
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
    </MobileLayout>
  )
}
