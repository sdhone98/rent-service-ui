export interface UserDetails {
  f_name: string
  m_name?: string
  l_name: string
  role: string
  ts: Date
}

export interface ContactDetails {
  email: string
  phn_no: string
  alt_phn_no?: string
  wa_no: string
}

export interface AddressDetails {
  old_add: string
  ct: string
  pn_code: string
}

export interface DocsDetails {
  aadhar_no: string
  pan_no: string
  voter_no: string
}

export interface PasswordDetails {
  userpass: string
}


export interface TenantAllDetails {
  id: number
  username: string
  name: string
  role: string
  contact: {
    id: number
    person: number
    email: string
    phn_no: string
    alt_phn_no?: string
    wa_no?: string
  } | null
  address: {
    id: number
    person: number
    old_add: string
    st: string
    dt: string
    ct: string
    pn_code: string
    ts: string
  } | null
  doc: {
    id: number
    aadhar_no: string
    pan_no: string
    voter_no?: string
  } | null
  ts: string
}

export interface RoomMasterDetails {
  id: number
  room_no: number
  flr_no: string
  add?: string
  build_name: string
  area: number
  layout: string
  meter: {
    meter_no: string
    bu_code: number
    con_type: string

  }
}

export interface RoomAllotmentInputDetails {
  room: number
  person: number
  start_date: string
}

export interface AllotmentMasterDetails {
  id: number
  room: number
  start_date: string
  end_date: string
  actual_end_date?: string
  is_active: boolean
  person_details: TenantAllDetails
  room_details: RoomMasterDetails
  allotment_extra?: {
    id: number
    agg_available: boolean
    is_painted: boolean
    is_water_tank: boolean
    is_grill: boolean
    is_ele_bill_clear: boolean
    desc: string
  }
  rental_detail?: {
    id: number
    deposit: number
    rent: number
    maintenance: number
    total_rent: number
  }
}

export interface TransactionsDetails {
  id: number
  room_map: number
  amount: number
  payment_mode: string
  comment?: string
  payment_ts: string
  ts: string
  is_rent: boolean
  room_details: AllotmentMasterDetails
}

export interface TransactionsPlainDetails {
  id: number
  amount: number
  payment_mode: string
  comment?: string
  payment_ts: string
  ts: string
  is_rent: boolean
}


export interface ComplainantsDetails {
  id: number
  room_map: number
  desc?: string
  is_active: boolean
  ts: string
  resolve_date?: string
}

export type RentStatus = "PAID" | "DUE" | "OVERDUE"
export type ComplaintStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED"



export interface TenantDashboardData {
  allotment: AllotmentMasterDetails,
  payments: TransactionsPlainDetails[],
  complainants: ComplainantsDetails[],
  rent: {
    month_label: string        // "January 2027"
    due_date: string           // "2027-01-05"
    rent: number
    maintenance: number
    previous_balance: number
    total_due: number
    status: RentStatus
  } | null
}