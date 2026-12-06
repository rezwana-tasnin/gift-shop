import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import AuthLayout, { AuthField } from '../../components/AuthLayout'
import Button from '../../components/ui/Button'
import PageMeta from '../../components/ui/PageMeta'
import { useToast } from '../../components/ui/Toast'
import { useAuth } from '../../context/AuthContext'

function strength(pw) {
  let s = 0
  if (pw.length >= 6) s++
  if (pw.length >= 10) s++
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++
  if (/\d|[^A-Za-z0-9]/.test(pw)) s++
  return s
}

const strengthLabel = ['Too short', 'Weak', 'Okay', 'Good', 'Strong']

export default function SignupPage() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()
  const [form, setForm] = useState({ name: '', email: '', password: '', agree: false })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const score = strength(form.password)

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))
    setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const submit = async (e) => {
    e.preventDefault()
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Tell us your name'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address'
    if (form.password.length < 6) next.password = 'Use at least 6 characters'
    if (!form.agree) next.agree = 'Please accept the terms to continue'
    setErrors(next)
    if (Object.keys(next).length) return

    setLoading(true)
    const user = await signup(form)
    toast(`Welcome, ${user.name.split(' ')[0]}!`, { description: 'Your account is ready.' })
    navigate(location.state?.from ?? '/account', { replace: true })
  }

  return (
    <>
      <PageMeta title="Create account" />
      <AuthLayout
        eyebrow="Join the studio"
        title="Create account"
        subtitle="Save your wishlist, keep track of every gift and get early access to new drops."
        footer={
          <>
            Already have an account?{' '}
            <Link to="/login" state={location.state} className="font-semibold text-accent hover:underline">
              Sign in
            </Link>
          </>
        }
      >
        <form onSubmit={submit} noValidate className="space-y-4">
          <AuthField label="Full name" autoComplete="name" value={form.name} error={errors.name} onChange={set('name')} />
          <AuthField label="Email" type="email" autoComplete="email" value={form.email} error={errors.email} onChange={set('email')} />
          <div>
            <AuthField
              label="Password"
              type="password"
              autoComplete="new-password"
              value={form.password}
              error={errors.password}
              onChange={set('password')}
            />
            {form.password ? (
              <div className="mt-2 flex items-center gap-3">
                <div className="flex flex-1 gap-1">
                  {[0, 1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      className="h-1 flex-1 rounded-full"
                      animate={{ backgroundColor: i < score ? 'var(--accent)' : 'var(--line)' }}
                    />
                  ))}
                </div>
                <span className="w-16 text-right text-[0.7rem] text-ink-soft">{strengthLabel[score]}</span>
              </div>
            ) : null}
          </div>
          <label className="flex items-start gap-2 text-xs text-ink-soft">
            <input type="checkbox" checked={form.agree} onChange={set('agree')} className="mt-0.5 h-4 w-4 accent-[var(--accent)]" />
            <span>
              I agree to the{' '}
              <Link to="/terms" className="text-accent underline underline-offset-2">
                terms
              </Link>{' '}
              and{' '}
              <Link to="/privacy" className="text-accent underline underline-offset-2">
                privacy policy
              </Link>
              .
            </span>
          </label>
          {errors.agree ? <p className="text-xs text-danger">{errors.agree}</p> : null}
          <Button type="submit" size="lg" className="w-full" loading={loading} loadingText="Creating account…">
            Create account
          </Button>
        </form>
      </AuthLayout>
    </>
  )
}
