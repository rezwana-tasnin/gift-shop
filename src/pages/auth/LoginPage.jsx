import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthLayout, { AuthField } from '../../components/AuthLayout'
import Button from '../../components/ui/Button'
import PageMeta from '../../components/ui/PageMeta'
import { useToast } from '../../components/ui/Toast'
import { useAuth } from '../../context/AuthContext'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()
  const [form, setForm] = useState({ email: '', password: '', remember: true })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const from = location.state?.from ?? '/account'

  const submit = async (e) => {
    e.preventDefault()
    const next = {}
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address'
    if (!form.password) next.password = 'Enter your password'
    setErrors(next)
    if (Object.keys(next).length) return

    setLoading(true)
    try {
      const user = await login(form)
      toast(`Welcome back, ${user.name.split(' ')[0]}`)
      navigate(from, { replace: true })
    } catch (err) {
      setErrors({ password: err.message })
      setLoading(false)
    }
  }

  return (
    <>
      <PageMeta title="Sign in" />
      <AuthLayout
        eyebrow="Welcome back"
        title="Sign in"
        subtitle="Track orders, save favourites and check out faster."
        footer={
          <>
            New to Gift Shop?{' '}
            <Link to="/signup" state={location.state} className="font-semibold text-accent hover:underline">
              Create an account
            </Link>
          </>
        }
      >
        <form onSubmit={submit} noValidate className="space-y-4">
          <AuthField
            label="Email"
            type="email"
            autoComplete="email"
            value={form.email}
            error={errors.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
          <AuthField
            label="Password"
            type="password"
            autoComplete="current-password"
            value={form.password}
            error={errors.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
          />
          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-ink-soft">
              <input
                type="checkbox"
                checked={form.remember}
                onChange={(e) => setForm((f) => ({ ...f, remember: e.target.checked }))}
                className="h-4 w-4 accent-[var(--accent)]"
              />
              Remember me
            </label>
            <Link to="/forgot-password" className="font-semibold text-ink-soft hover:text-ink">
              Forgot password?
            </Link>
          </div>
          <Button type="submit" size="lg" className="w-full" loading={loading} loadingText="Signing in…">
            Sign in
          </Button>
          <p className="text-center text-[0.7rem] text-ink-faint">Demo store — any email and a 6+ character password works.</p>
        </form>
      </AuthLayout>
    </>
  )
}
