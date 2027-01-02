import { format, parseISO } from "date-fns"

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
})

export const formatCurrency = (n: number) => inr.format(n)

export const formatDate = (iso: string, pattern = "d MMM yyyy") =>
  format(parseISO(iso), pattern)