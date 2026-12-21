import { useState, type FormEvent } from "react"
import { Navigate, useNavigate } from "react-router-dom"
import { PageIntro } from "@/components/PageIntro"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { credentialsMatch, isPortalLoggedIn, startPortalSession } from "@/lib/portal-session"

type FieldName = "email" | "password"
type FieldErrors = Partial<Record<FieldName, string>>

export function PortalLoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)

  if (isPortalLoggedIn()) {
    return <Navigate to="/portal/dashboard" replace />
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors: FieldErrors = {}
    if (!email.trim()) {
      nextErrors.email = "Please enter your email or username."
    }
    if (!password.trim()) {
      nextErrors.password = "Please enter your password."
    }
    setErrors(nextErrors)
    setFormError(null)

    const firstInvalid = (Object.keys(nextErrors) as FieldName[]).find((field) => nextErrors[field])
    if (firstInvalid) {
      document.getElementById(`portal-${firstInvalid}`)?.focus()
      return
    }

    if (!credentialsMatch(email, password)) {
      setFormError("That username or password is incorrect.")
      document.getElementById("portal-email")?.focus()
      return
    }

    startPortalSession()
    navigate("/portal/dashboard", { replace: true })
  }

  return (
    <>
      <PageIntro
        kicker="Portal"
        title="Log in to the portal."
        body="Enter your email or username and password to continue."
      />

      <section className="container-site mt-12" aria-label="Portal login">
        <form
          noValidate
          onSubmit={onSubmit}
          className="mx-auto max-w-md rounded-[2rem] border border-border bg-card p-6 shadow-[0_30px_80px_-50px_oklch(0.26_0.07_258/0.5)] sm:p-8"
        >
          {formError && (
            <p role="alert" className="mb-6 rounded-2xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {formError}
            </p>
          )}
          <div className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="portal-email">Email / username</Label>
              <Input
                id="portal-email"
                name="email"
                type="text"
                autoComplete="username"
                value={email}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "portal-email-error" : undefined}
                className="h-11 rounded-xl px-3"
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (errors.email) setErrors((current) => ({ ...current, email: undefined }))
                  if (formError) setFormError(null)
                }}
              />
              {errors.email && (
                <p id="portal-email-error" className="text-destructive text-sm">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="portal-password">Password</Label>
              <Input
                id="portal-password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={password}
                aria-invalid={errors.password ? true : undefined}
                aria-describedby={errors.password ? "portal-password-error" : undefined}
                className="h-11 rounded-xl px-3"
                onChange={(event) => {
                  setPassword(event.target.value)
                  if (errors.password) setErrors((current) => ({ ...current, password: undefined }))
                  if (formError) setFormError(null)
                }}
              />
              {errors.password && (
                <p id="portal-password-error" className="text-destructive text-sm">
                  {errors.password}
                </p>
              )}
            </div>
          </div>

          <Button type="submit" className="mt-6 h-12 w-full rounded-full px-6 text-base font-semibold">
            Log In
          </Button>
        </form>
      </section>
    </>
  )
}
