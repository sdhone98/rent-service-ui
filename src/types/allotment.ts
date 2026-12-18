export interface AllotmentDetails {
  room: number
  person: number
  start_date: string          // "2026-12-10"
}

export interface AllotmentExtraDetails {
  agg_available: boolean
  is_painted: boolean
  is_water_tank: boolean
  is_grill: boolean
  is_ele_bill_clear: boolean
  desc: string
}

export interface RentalDetails {
  deposit: number
  rent: number
  maintenance: number
}

export interface Room {
  id: number
  room_no: string
  build_name: string
}