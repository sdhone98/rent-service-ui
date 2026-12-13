export type Role = "owner" | "tenant"
export interface User { id: number; name?: string; role: Role }