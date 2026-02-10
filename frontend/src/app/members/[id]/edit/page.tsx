"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { MobileLayout } from "@/components/layout"
import { api, Member, CreateMemberData } from "@/lib/api"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Loader2, Save } from "lucide-react"

export default function EditMemberPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  const [formData, setFormData] = useState<CreateMemberData>({
    full_name: "",
    date_of_birth: "",
    gender: "",
    baptism_water: false,
    baptism_spirit: false,
    disciple_maker: "",
    phone_number: "",
    physical_address: "",
    id_number: "",
  })

  useEffect(() => {
    const loadMember = async () => {
      try {
        const data = await api.getMember(id)
        setFormData({
          full_name: data.full_name,
          date_of_birth: data.date_of_birth || "",
          gender: data.gender || "",
          baptism_water: data.baptism_water,
          baptism_spirit: data.baptism_spirit,
          disciple_maker: data.disciple_maker || "",
          phone_number: data.phone_number || "",
          physical_address: data.physical_address || "",
          id_number: data.id_number || "",
        })
      } catch (error) {
        console.error("Failed to load member:", error)
        setError("Failed to load member data")
      } finally {
        setIsLoading(false)
      }
    }

    loadMember()
  }, [id])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!formData.full_name.trim()) {
      setError("Full name is required")
      return
    }

    setIsSubmitting(true)

    try {
      const dataToSubmit: Partial<CreateMemberData> = {
        ...formData,
        date_of_birth: formData.date_of_birth || undefined,
        id_number: formData.id_number || undefined,
      }

      await api.updateMember(id, dataToSubmit)
      router.push(`/members/${id}`)
    } catch (err) {
      const apiError = err as { message: string }
      setError(apiError.message || "Failed to update member")
    } finally {
      setIsSubmitting(false)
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

  return (
    <MobileLayout>
      <div className="py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link
            href={`/members/${id}`}
            className="p-2 -ml-2 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="size-6 text-slate-700" />
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">Edit Member</h1>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-5 space-y-4">
            <h2 className="font-bold text-slate-900">Personal Information</h2>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Full Name <span className="text-red-500">*</span>
              </label>
              <Input
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                placeholder="Enter full name"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Date of Birth
                </label>
                <Input
                  type="date"
                  name="date_of_birth"
                  value={formData.date_of_birth}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full h-12 px-4 rounded-xl border-2 border-slate-200 bg-white text-slate-900 focus:border-covenant focus:ring-0 outline-none transition-colors"
                >
                  <option value="">Select...</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">ID Number</label>
              <Input
                name="id_number"
                value={formData.id_number}
                onChange={handleChange}
                placeholder="National ID number"
              />
            </div>
          </div>

          {/* Baptism Status */}
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-5 space-y-4">
            <h2 className="font-bold text-slate-900">Baptism Status</h2>

            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 rounded-xl border-2 border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors">
                <input
                  type="checkbox"
                  name="baptism_water"
                  checked={formData.baptism_water}
                  onChange={handleChange}
                  className="size-5 rounded border-slate-300 text-covenant focus:ring-covenant"
                />
                <span className="font-medium text-slate-700">Baptized in Water</span>
              </label>

              <label className="flex items-center gap-3 p-3 rounded-xl border-2 border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors">
                <input
                  type="checkbox"
                  name="baptism_spirit"
                  checked={formData.baptism_spirit}
                  onChange={handleChange}
                  className="size-5 rounded border-slate-300 text-covenant focus:ring-covenant"
                />
                <span className="font-medium text-slate-700">Baptized in Holy Spirit</span>
              </label>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Disciple Maker
              </label>
              <Input
                name="disciple_maker"
                value={formData.disciple_maker}
                onChange={handleChange}
                placeholder="Who discipled this member?"
              />
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-5 space-y-4">
            <h2 className="font-bold text-slate-900">Contact Information</h2>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Phone Number</label>
              <Input
                type="tel"
                name="phone_number"
                value={formData.phone_number}
                onChange={handleChange}
                placeholder="e.g., 0771234567"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Physical Address
              </label>
              <textarea
                name="physical_address"
                value={formData.physical_address}
                onChange={handleChange}
                placeholder="Enter physical address"
                rows={3}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-covenant focus:ring-0 outline-none transition-colors resize-none"
              />
            </div>
          </div>

          {/* Submit Button */}
          <Button type="submit" size="xl" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="size-5 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="size-5" />
                Save Changes
              </>
            )}
          </Button>
        </form>
      </div>
    </MobileLayout>
  )
}
