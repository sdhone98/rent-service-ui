const A = "access_token", R = "refresh_token"
export const tokenStorage = {
  getAccess: () => localStorage.getItem(A),
  getRefresh: () => localStorage.getItem(R),
  setAccess: (t: string) => localStorage.setItem(A, t),
  setTokens: (access: string, refresh: string) => {
    localStorage.setItem(A, access); localStorage.setItem(R, refresh)
  },
  clear: () => { localStorage.removeItem(A); localStorage.removeItem(R) },
}