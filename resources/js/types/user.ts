export interface User {
  id: number
  name: string
  email: string
  gravatar: string
  profile_photo_url: string | null
  email_verified_at: string | null
  [key: string]: unknown
}
