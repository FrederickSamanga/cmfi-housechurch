const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

interface ApiError {
  message: string
  status: number
}

class ApiClient {
  private csrfToken: string | null = null

  async getCSRFToken(): Promise<string> {
    const response = await fetch(`${API_URL}/csrf/`, {
      credentials: 'include',
    })

    if (!response.ok) {
      throw new Error('Failed to get CSRF token')
    }

    const data = await response.json()
    this.csrfToken = data.csrfToken
    return data.csrfToken as string
  }

  async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_URL}${endpoint}`

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }

    if (options.headers) {
      Object.assign(headers, options.headers as Record<string, string>)
    }

    // Add CSRF token for non-GET requests
    if (options.method && options.method !== 'GET') {
      const csrfToken = await this.getCSRFToken()
      headers['X-CSRFToken'] = csrfToken
    }

    const response = await fetch(url, {
      ...options,
      headers,
      credentials: 'include',
    })

    if (!response.ok) {
      let message = 'An error occurred'

      try {
        const errorData = await response.json()
        if (errorData.detail) {
          message = errorData.detail
        } else if (errorData.non_field_errors) {
          message = errorData.non_field_errors[0]
        } else if (typeof errorData === 'object') {
          const firstKey = Object.keys(errorData)[0]
          if (firstKey && Array.isArray(errorData[firstKey])) {
            message = errorData[firstKey][0]
          }
        }
      } catch {
        message = response.statusText
      }

      const error: ApiError = { message, status: response.status }
      throw error
    }

    return response.json()
  }

  // Auth endpoints
  async login(phoneNumber: string, password: string) {
    return this.request<{ user: User; message: string }>('/auth/login/', {
      method: 'POST',
      body: JSON.stringify({ phone_number: phoneNumber, password }),
    })
  }

  async logout() {
    await this.request('/auth/logout/', { method: 'POST' })
    this.csrfToken = null
  }

  async getMe() {
    return this.request<User>('/auth/me/')
  }

  // Province endpoints
  async getProvinces() {
    return this.request<Province[]>('/provinces/')
  }

  async createProvince(data: Partial<Province>) {
    return this.request<Province>('/provinces/', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // Locality endpoints
  async getLocalities() {
    return this.request<Locality[]>('/localities/')
  }

  async createLocality(data: Partial<Locality>) {
    return this.request<Locality>('/localities/', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // House Church endpoints
  async getHouseChurches() {
    return this.request<HouseChurch[]>('/house-churches/')
  }

  async getHouseChurch(id: string) {
    return this.request<HouseChurch>(`/house-churches/${id}/`)
  }

  async createHouseChurch(data: Partial<HouseChurch>) {
    return this.request<HouseChurch>('/house-churches/', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateHouseChurch(id: string, data: Partial<HouseChurch>) {
    return this.request<HouseChurch>(`/house-churches/${id}/`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
  }

  // Member endpoints
  async getMembers() {
    return this.request<MemberListItem[]>('/members/')
  }

  async getMember(id: string) {
    return this.request<Member>(`/members/${id}/`)
  }

  async createMember(data: CreateMemberData) {
    return this.request<Member>('/members/', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateMember(id: string, data: Partial<CreateMemberData>) {
    return this.request<Member>(`/members/${id}/`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
  }

  async searchMembers(query: string) {
    return this.request<MemberListItem[]>(`/members/search/?q=${encodeURIComponent(query)}`)
  }
}

// Types
export interface User {
  id: string
  phone_number: string
  full_name: string
  email?: string
  role: 'admin' | 'provincial' | 'locality' | 'housechurch'
  province?: string
  locality?: string
  house_church?: string
  is_active: boolean
  created_at: string
}

export interface Province {
  id: string
  name: string
  code?: string
  is_active: boolean
  locality_count: number
  created_at: string
}

export interface Locality {
  id: string
  name: string
  province: string
  province_name: string
  is_active: boolean
  house_church_count: number
  created_at: string
}

export interface HouseChurch {
  id: string
  assembly_name: string
  locality: string
  locality_name: string
  province_name: string
  leaders: string
  treasurers: string
  date_planted?: string
  meeting_day?: string
  meeting_time?: string
  address?: string
  is_active: boolean
  member_count: number
  created_at: string
}

export interface Member {
  id: string
  full_name: string
  date_of_birth?: string
  age?: number
  gender?: string
  baptism_water: boolean
  baptism_spirit: boolean
  baptism_status: string
  disciple_maker?: string
  phone_number?: string
  physical_address?: string
  id_number?: string
  house_church: string
  house_church_name: string
  date_joined: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface MemberListItem {
  id: string
  full_name: string
  phone_number?: string
  baptism_status: string
  is_active: boolean
}

export interface CreateMemberData {
  full_name: string
  date_of_birth?: string
  gender?: string
  baptism_water?: boolean
  baptism_spirit?: boolean
  disciple_maker?: string
  phone_number?: string
  physical_address?: string
  id_number?: string
  house_church?: string
}

export const api = new ApiClient()
