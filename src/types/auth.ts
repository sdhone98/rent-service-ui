export type Role = "owner" | "tenant"

export interface User {
  id: number
  username: string
  name?: string
  role: Role
}