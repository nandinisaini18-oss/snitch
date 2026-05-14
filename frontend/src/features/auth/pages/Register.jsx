import React, { useState, useCallback } from 'react'
import { Link, useNavigate } from 'react-router'
import AuthLayout from '../components/AuthLayout'
import InputField from '../components/InputField'
import { useAuth } from '../hooks/useAuth'

/* ── Google icon (inline SVG) ───────────────────────────────────── */
const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 flex-shrink-0" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
)

/* ── Eye / EyeOff icons ─────────────────────────────────────────── */
const EyeIcon = ({ open, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={open ? 'Hide password' : 'Show password'}
    className="p-1 text-stone-400 hover:text-stone-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 rounded"
    tabIndex={0}
  >
    {open ? (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
      </svg>
    ) : (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )}
  </button>
)

/* ── Validators ──────────────────────────────────────────────────── */
const validators = {
  fullname: (v) =>
    !v.trim() ? 'Full name is required' : v.trim().length < 2 ? 'Name must be at least 2 characters' : '',
  email: (v) =>
    !v ? 'Email is required' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Enter a valid email address' : '',
  password: (v) =>
    !v ? 'Password is required' : v.length < 6 ? 'Password must be at least 6 characters' : '',
  contact: (v) =>
    !v ? 'Contact is required' : !/^\d{10}$/.test(v) ? 'Contact must be exactly 10 digits' : '',
}

/* ── Component ───────────────────────────────────────────────────── */
const Register = () => {
  const navigate = useNavigate()
  const { handleRegister } = useAuth()

  const [form, setForm] = useState({
    fullname: '',
    email: '',
    password: '',
    contact: '',
    isSeller: false,
  })
  const [touched, setTouched] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')
  const [success, setSuccess] = useState('')

  /* derive errors */
  const errors = {
    fullname: touched.fullname ? validators.fullname(form.fullname) : '',
    email: touched.email ? validators.email(form.email) : '',
    password: touched.password ? validators.password(form.password) : '',
    contact: touched.contact ? validators.contact(form.contact) : '',
  }

  const isFormValid =
    Object.keys(validators).every((k) => validators[k](form[k]) === '') &&
    !loading

  const handleChange = useCallback(
    (e) => {
      const { name, value, type, checked } = e.target
      setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
      setApiError('')
    },
    []
  )

  const handleBlur = useCallback((e) => {
    const { name } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    /* mark all touched */
    setTouched({ fullname: true, email: true, password: true, contact: true })
    if (!isFormValid) return

    setLoading(true)
    setApiError('')
    setSuccess('')

    try {
      await handleRegister({
        fullname: form.fullname,
        email: form.email,
        password: form.password,
        contact: form.contact,
        isSeller: String(form.isSeller),
      })
      setSuccess('Account created! Redirecting…')
      setTimeout(() => navigate('/login'), 1500)
    } catch (err) {
      setApiError(err?.response?.data?.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout>
      {/* Mobile logo */}
      <div className="lg:hidden mb-8 text-center">
        <span className="text-3xl font-black tracking-tight text-stone-900">SNITCH</span>
        <div className="mx-auto mt-1 h-px w-8 bg-stone-300" />
      </div>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-stone-900 tracking-tight">SNITCH</h1>
        <p className="mt-1 text-sm text-stone-500">Register to your Snitch account.</p>
      </div>

      {/* Success / Error banners */}
      {success && (
        <div role="status" className="mb-5 flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
          <svg className="h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          {success}
        </div>
      )}
      {apiError && (
        <div role="alert" className="mb-5 flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
          <svg className="h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M21 12A9 9 0 113 12a9 9 0 0118 0z" />
          </svg>
          {apiError}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <InputField
          id="fullname"
          label="Full Name"
          type="text"
          value={form.fullname}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="John Doe"
          error={errors.fullname}
          required
          disabled={loading}
          autoComplete="name"
        />

        <InputField
          id="email"
          label="Email Address"
          type="email"
          value={form.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="john@example.com"
          error={errors.email}
          required
          disabled={loading}
          autoComplete="email"
        />

        <InputField
          id="password"
          label="Password"
          type={showPassword ? 'text' : 'password'}
          value={form.password}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Min. 6 characters"
          error={errors.password}
          required
          disabled={loading}
          autoComplete="new-password"
          rightSlot={
            <EyeIcon
              open={showPassword}
              onClick={() => setShowPassword((v) => !v)}
            />
          }
        />

        <InputField
          id="contact"
          label="Contact Number"
          type="tel"
          value={form.contact}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="10-digit mobile number"
          error={errors.contact}
          required
          disabled={loading}
          autoComplete="tel"
        />

        {/* isSeller Toggle */}
        <div className="flex items-center justify-between py-3 border-b-2 border-stone-200">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">Seller Account</p>
            <p className="text-xs text-stone-400 mt-0.5">List and sell your own products</p>
          </div>
          <button
            type="button"
            id="isSeller"
            role="switch"
            aria-checked={form.isSeller}
            onClick={() => setForm((f) => ({ ...f, isSeller: !f.isSeller }))}
            disabled={loading}
            className={`relative inline-flex h-6 w-11 flex-shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed
              ${form.isSeller ? 'bg-stone-900' : 'bg-stone-200'}`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200
                ${form.isSeller ? 'translate-x-6' : 'translate-x-1'}`}
            />
          </button>
        </div>

        {/* Submit */}
        <button
          type="submit"
          id="register-submit"
          disabled={!isFormValid || loading}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-stone-900 px-6 py-3.5 text-sm font-semibold text-white tracking-wide transition-all duration-200 hover:bg-stone-800 hover:shadow-lg active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 focus-visible:ring-offset-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-stone-900 disabled:hover:shadow-none"
        >
          {loading ? (
            <>
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Creating account…
            </>
          ) : (
            'Register'
          )}
        </button>
        {/* Google SSO */}
        <a type="button"
          className="flex w-full items-center justify-center gap-3 rounded-lg border border-stone-200 bg-white px-4 py-3 text-sm font-medium text-stone-700 shadow-sm transition hover:bg-stone-50 hover:border-stone-300 hover:shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 active:scale-[0.99]"href="/api/auth/google">
            <GoogleIcon />
            Continue with Google</a>
      {/* <button
        type="button"
        className="flex w-full items-center justify-center gap-3 rounded-lg border border-stone-200 bg-white px-4 py-3 text-sm font-medium text-stone-700 shadow-sm transition hover:bg-stone-50 hover:border-stone-300 hover:shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 active:scale-[0.99]"
      >
        <GoogleIcon />
        Continue with Google
      </button> */}
      </form>

      {/* Footer link */}
      <p className="mt-6 text-center text-sm text-stone-500">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-semibold text-stone-900 underline underline-offset-2 hover:text-stone-600 transition-colors"
        >
          Login
        </Link>
      </p>
    </AuthLayout>
  )
}

export default Register
