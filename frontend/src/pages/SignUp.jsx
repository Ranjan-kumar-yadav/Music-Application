
import { useState } from 'react'
import { Link } from 'react-router'
import Button from '../components/Button'

function SignUp() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [passwordError, setPasswordError] = useState('')
  const [feedback, setFeedback] = useState(null)

  function clearFeedback() {
    setPasswordError('')
    setFeedback(null)
  }

  function handleSubmit(event) {
    event.preventDefault()
    clearFeedback()

    const formData = new FormData(event.currentTarget)
    const password = formData.get('password')
    const confirmPassword = formData.get('confirmPassword')

    if (password !== confirmPassword) {
      setPasswordError('Passwords do not match. Please check both fields.')
      return
    }

    setFeedback({
      type: 'success',
      message: 'Demo sign-up submitted. No account was created.',
    })
  }

  return (
    <main className="flex min-h-screen bg-[#0b0f0d] text-white">
      {/* Branding panel */}
      <section className="relative hidden flex-1 flex-col justify-between overflow-hidden border-r border-white/10 bg-gradient-to-br from-[#14251a] via-[#0d1510] to-[#0b0f0d] p-10 lg:flex xl:p-16">
        <Link to="/" className="text-3xl font-bold tracking-tight">
          Renix<span className="text-green-400">.</span>
        </Link>

        <div className="relative z-10 max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-green-400">
            YOUR MUSIC. YOUR MOOD.
          </p>

          <h1 className="mt-6 text-5xl font-bold leading-tight xl:text-6xl">
            Your journey.
            <br />
            Your <span className="text-green-400">sound.</span>
          </h1>

          <p className="mt-6 max-w-md text-lg leading-8 text-gray-400">
            Create your account, explore new music and discover sounds for
            every mood.
          </p>

          <div className="mt-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-green-400/20 bg-green-400/10 text-2xl text-green-400">
              ♫
            </div>
            <div>
              <p className="font-medium">Your music journey starts here.</p>
              <p className="mt-1 text-sm text-gray-500">
                Discover a sound that feels like you.
              </p>
            </div>
          </div>
        </div>

        <p className="text-sm text-gray-500">
          © 2026 Renix. Made for music lovers.
        </p>

        <div className="pointer-events-none absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-green-400/10 blur-[100px]" />
      </section>

      {/* Sign up form */}
      <section className="flex w-full items-center justify-center px-5 py-10 sm:px-8 lg:w-[520px] lg:flex-none xl:w-[600px]">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-8 inline-block text-3xl font-bold lg:hidden">
            Renix<span className="text-green-400">.</span>
          </Link>

          <div className="mb-7">
            <p className="text-sm font-semibold uppercase tracking-widest text-green-400">
              Get started
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Create your account
            </h2>

            <p className="mt-3 leading-6 text-gray-400">
              Join Renix and find music for every mood.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-gray-300">
                Full name
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                required
                onChange={clearFeedback}
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-base text-white outline-none transition placeholder:text-gray-600 focus:border-green-400 focus:ring-2 focus:ring-green-400/10"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-300">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                onChange={clearFeedback}
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-base text-white outline-none transition placeholder:text-gray-600 focus:border-green-400 focus:ring-2 focus:ring-green-400/10"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-300">
                Password
              </label>
              <div className="flex items-center rounded-xl border border-white/10 bg-white/[0.04] pr-4 transition focus-within:border-green-400 focus-within:ring-2 focus-within:ring-green-400/10">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Create a password"
                  minLength={8}
                  required
                  onChange={clearFeedback}
                  className="min-w-0 flex-1 bg-transparent px-4 py-3.5 text-base text-white outline-none placeholder:text-gray-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  className="shrink-0 text-sm text-gray-400 transition hover:text-green-400"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <p className="mt-1.5 text-xs text-gray-500">
                Use at least 8 characters.
              </p>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium text-gray-300">
                Confirm password
              </label>
              <div className="flex items-center rounded-xl border border-white/10 bg-white/[0.04] pr-4 transition focus-within:border-green-400 focus-within:ring-2 focus-within:ring-green-400/10">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Enter your password again"
                  minLength={8}
                  required
                  aria-invalid={Boolean(passwordError)}
                  aria-describedby={passwordError ? 'confirmPassword-error' : undefined}
                  onChange={clearFeedback}
                  className="min-w-0 flex-1 bg-transparent px-4 py-3.5 text-base text-white outline-none placeholder:text-gray-600"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((current) => !current)}
                  className="shrink-0 text-sm text-gray-400 transition hover:text-green-400"
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {passwordError && (
                <p
                  id="confirmPassword-error"
                  role="alert"
                  className="mt-2 text-sm text-red-300"
                >
                  {passwordError}
                </p>
              )}
            </div>

            <div className="flex items-start gap-3 pt-1">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                required
                onChange={clearFeedback}
                className="mt-1 h-4 w-4 accent-green-400"
              />
              <label htmlFor="terms" className="text-sm leading-5 text-gray-400">
                I agree to the Terms of Service and Privacy Policy.
              </label>
            </div>

            <Button type="submit" className="w-full rounded-xl py-3.5">
              Create Account <span className="ml-2">→</span>
            </Button>
          </form>

          {feedback && (
            <p
              role="status"
              aria-live="polite"
              className="mt-4 rounded-xl border border-green-400/20 bg-green-400/5 px-4 py-3 text-sm text-green-300"
            >
              {feedback.message}
            </p>
          )}

          <p className="mt-6 text-center text-sm text-gray-400">
            Already have an account?{' '}
            <Link
              to="/signin"
              className="font-semibold text-green-400 transition hover:text-green-300"
            >
              Sign in
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}

export default SignUp
