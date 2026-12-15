import { useCallback, useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAppDispatch } from "@/app/hooks"
import { logout } from "@/features/auth/authSlice"
import { refreshAccessToken, SessionExpiredError } from "@/lib/api"
import { getTokenExpiry } from "@/lib/jwt"
import { notify } from "@/lib/notify"
import { tokenStorage } from "@/lib/tokenStorage"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

// ── Tune these ──────────────────────────────────────────
const IDLE_LIMIT_MS = 30 * 60 * 1000    // log out after 30 min of no activity
const WARNING_MS = 60 * 1000            // show the dialog for the last 60 s
const REFRESH_BEFORE_MS = 60 * 1000     // refresh when the token has < 60 s left
const RETRY_REFRESH_MS = 15 * 1000      // wait before retrying a failed refresh
const ACTIVITY_THROTTLE_MS = 5 * 1000   // write activity at most every 5 s
// ────────────────────────────────────────────────────────

const ACTIVITY_EVENTS = ["mousemove", "mousedown", "keydown", "scroll", "touchstart"] as const

export default function SessionManager() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null)

  const warningOpen = useRef(false)
  const ending = useRef(false)
  const lastRefreshTry = useRef(0)

  const endSession = useCallback(
    (message?: string) => {
      if (ending.current) return
      ending.current = true
      dispatch(logout())
      if (message) notify.warning(message)
      navigate("/", { replace: true })
    },
    [dispatch, navigate]
  )

  // 1) Track user activity
  useEffect(() => {
    let lastWrite = 0

    const onActivity = () => {
      if (warningOpen.current) return   // during the warning, only the button counts
      const now = Date.now()
      // Don't let a first mouse move "revive" a session that already timed out
      if (now - tokenStorage.getLastActivity() >= IDLE_LIMIT_MS) return
      if (now - lastWrite < ACTIVITY_THROTTLE_MS) return
      lastWrite = now
      tokenStorage.touchActivity()
    }

    ACTIVITY_EVENTS.forEach((e) => window.addEventListener(e, onActivity, { passive: true }))
    return () => ACTIVITY_EVENTS.forEach((e) => window.removeEventListener(e, onActivity))
  }, [])

  // 2) Check idle time + token expiry every second (wall-clock based)
  useEffect(() => {
    const tick = () => {
      if (!tokenStorage.getAccess()) return

      const now = Date.now()
      const idle = now - tokenStorage.getLastActivity()

      if (idle >= IDLE_LIMIT_MS) {
        endSession("You were logged out due to inactivity.")
        return
      }

      const warn = idle >= IDLE_LIMIT_MS - WARNING_MS
      warningOpen.current = warn
      setSecondsLeft(warn ? Math.ceil((IDLE_LIMIT_MS - idle) / 1000) : null)

      // Keep the token alive while the user is still within the idle window
      const exp = getTokenExpiry(tokenStorage.getAccess())
      if (exp && exp - now < REFRESH_BEFORE_MS && now - lastRefreshTry.current > RETRY_REFRESH_MS) {
        lastRefreshTry.current = now
        refreshAccessToken().catch((err) => {
          if (err instanceof SessionExpiredError) {
            endSession("Your session has expired. Please log in again.")
          }
          // network / server errors: keep the session, we retry shortly
        })
      }
    }

    const interval = setInterval(tick, 1000)
    const onVisible = () => { if (document.visibilityState === "visible") tick() }
    const onExpired = () => endSession("Your session has expired. Please log in again.")

    // Another tab logged out → follow it
    const onStorage = (e: StorageEvent) => {
      if (e.key === "access_token" && !e.newValue) endSession()
    }

    tick()
    document.addEventListener("visibilitychange", onVisible)
    window.addEventListener("focus", tick)
    window.addEventListener("session-expired", onExpired)
    window.addEventListener("storage", onStorage)

    return () => {
      clearInterval(interval)
      document.removeEventListener("visibilitychange", onVisible)
      window.removeEventListener("focus", tick)
      window.removeEventListener("session-expired", onExpired)
      window.removeEventListener("storage", onStorage)
    }
  }, [endSession])

  const stayLoggedIn = () => {
    tokenStorage.touchActivity()
    warningOpen.current = false
    setSecondsLeft(null)
  }

  return (
    <AlertDialog open={secondsLeft !== null}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you still there?</AlertDialogTitle>
          <AlertDialogDescription>
            You will be logged out in {secondsLeft} seconds because of inactivity.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={() => endSession()}>Log out now</AlertDialogCancel>
          <AlertDialogAction onClick={stayLoggedIn}>Stay logged in</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}