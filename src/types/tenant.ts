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
    st: string        // state
    dt: string        // district
    ct: string        // city
    pn_code: string
    ts: string
  } | null
  ts: string          // created at
}