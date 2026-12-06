import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { MailCheck } from 'lucide-react'
import AuthLayout, { AuthField } from '../../components/AuthLayout'
import Button from '../../components/ui/Button'
import PageMeta from '../../components/ui/PageMeta'
import { useAuth } from '../../context/AuthContext'

export default function ForgotPasswordPage() {
  const { requestPasswordReset } = useAuth()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Enter the email linked to your account')
      return
    }
    setLoading(true)
    await requestPasswordReset(email)
    setLoading(false)
    setSent(true)
  }

  return (
    <>
      <PageMeta title="Reset password" />
      <AuthLayout
        eyebrow="Account help"
        title={sent ? 'Check your inbox' : 'Forgot password?'}
        subtitle={sent ? null : 'Enter your email and we’ll send you a link to reset your password.'}
        footer={
          <Link to="/login" className="font-semibold text-accent hover:underline">
            ← Back to sign in
          </Link>
        }
      >
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div
              key="sent"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl bg-subtle p-6 text-center"
            >
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
                className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-on-accent"
              >
                <MailCheck className="h-6 w-6" />
              </motion.span>
              <p className="mt-4 text-sm text-ink-soft">
                If an account exists for <span className="font-semibold text-ink">{email}</span>, a reset link is on its
                way. It expires in 30 minutes.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-4 text-xs font-semibold text-ink-soft underline underline-offset-2 hover:text-ink"
              >
                Use a different email
              </button>
            </motion.div>
          ) : (
            <motion.form key="form" exit={{ opacity: 0, y: -8 }} onSubmit={submit} noValidate className="space-y-4">
              <AuthField
                label="Email"
                type="email"
                autoComplete="email"
                value={email}
                error={error}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setError('')
                }}
              />
              <Button type="submit" size="lg" className="w-full" loading={loading} loadingText="Sending link…">
                Send reset link
              </Button>
            </motion.form>
          )}
        </AnimatePresence>
      </AuthLayout>
    </>
  )
}
