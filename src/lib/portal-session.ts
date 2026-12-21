const PORTAL_SESSION_KEY = "garcias-portal-session"
const PORTAL_USERNAME = "Prometheusreg1"
const PORTAL_PASSWORD = "Trash1234"

export function isPortalLoggedIn(): boolean {
  return sessionStorage.getItem(PORTAL_SESSION_KEY) === "1"
}

export function startPortalSession(): void {
  sessionStorage.setItem(PORTAL_SESSION_KEY, "1")
}

export function credentialsMatch(username: string, password: string): boolean {
  return username.trim() === PORTAL_USERNAME && password === PORTAL_PASSWORD
}
