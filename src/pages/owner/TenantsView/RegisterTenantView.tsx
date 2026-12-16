import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Page from "@/components/common/Page"
import Stepper from "@/components/common/Stepper"
import {
  createTenantUser,
  saveAddressDetails,
  saveContactDetails,
  updateTenantUser,
} from "@/features/tenants/tenantApi"
import type { AddressDetails, ContactDetails, UserDetails } from "@/types/tenant"
import UserDetailsStep from "@/components/owner/TenantRegistration/UserDetailsStep"
import ContactDetailsStep from "@/components/owner/TenantRegistration/ContactDetailsStep"
import AddressDetailsStep from "@/components/owner/TenantRegistration/AddressDetailsStep"
import { notify, notifyApiError } from "@/lib/notify"

const steps = ["User details", "Contact details", "Address details"]

export default function RegisterTenantView() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [tenantId, setTenantId] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Keeps what was typed so "Back" doesn't lose it
  const [user, setUser] = useState<Partial<UserDetails>>({ role: "tenant" })
  const [contact, setContact] = useState<Partial<ContactDetails>>({})
  const [address, setAddress] = useState<Partial<AddressDetails>>({})


  const saveUser = async (values: UserDetails) => {
    try {
      if (tenantId) {
        const res = await updateTenantUser(tenantId, values)
        notify.success(res.message ?? "User details updated")
      } else {
        const { id, message } = await createTenantUser(values)
        setTenantId(id)
        notify.success(message ?? "User created")
      }
      setUser(values)
      setStep(1)
    } catch (err) {
      notifyApiError(err, "Could not save user details")
    }
  }

  // Step 2: save contact details for that id
  const saveContact = async (values: ContactDetails) => {
    if (!tenantId) return
    try {
      const res = await saveContactDetails(tenantId, values)
      notify.success(res.message ?? "Contact details saved")
      setContact(values)
      setStep(2)
    } catch (err) {
      notifyApiError(err, "Could not save contact details")
    }
  }

  // Step 3: save address details, then finish
  const saveAddress = async (values: AddressDetails) => {
    if (!tenantId) return
    try {
      const res = await saveAddressDetails(tenantId, values)
      notify.success(res.message ?? "Tenant registered")
      navigate("/owner/tenants", { replace: true })
    } catch (err) {
      notifyApiError(err, "Could not save address details")
    }
  }
  const goBack = () => { setError(null); setStep((s) => s - 1) }

  return (
    <Page title="Add Tenant">
      <Stepper steps={steps} current={step} className="mb-8" />

      <div className="max-w-2xl rounded-lg border p-6">
        {error && (
          <p className="mb-4 rounded-md bg-destructive/10 p-3 text-sm text-destructive">
            {error}
          </p>
        )}

        {step === 0 && (
          <UserDetailsStep defaultValues={user} onSubmit={saveUser} />
        )}

        {step === 1 && (
          <ContactDetailsStep defaultValues={contact} onSubmit={saveContact} onBack={goBack} />
        )}

        {step === 2 && (
          <AddressDetailsStep
            defaultValues={address}
            onSubmit={saveAddress}
            onBack={goBack}
            submitLabel="Finish"
          />
        )}
      </div>
    </Page>
  )
}