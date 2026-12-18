export interface TransactionInputDetails {
  amount: number
  is_rent: boolean
  payment_mode: string
  comment?: string | null
  payment_ts: Date
}
