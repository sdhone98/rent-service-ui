import { useAppDispatch } from "@/app/hooks"
import { useNavigate, useParams } from "react-router-dom"

export default function TenantDetailsView() {
    const { id } = useParams()
    const tenantId = Number(id)
    const navigate = useNavigate()
    const dispatch = useAppDispatch()

}


