export interface UserDetails {
    f_name: string
    m_name?: string
    l_name: string
    role: string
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
  ts: string
}

export interface RoomMasterDetails {
  id: number
  room_no: number
  flr_no: number
  add: string
  build_name: string
  area: number
  layout: number
}