import React, { useState } from 'react'
import { Rocket, Mail, Lock, Loader2, AlertCircle } from 'lucide-react'

interface LoginPageProps {
  onSignIn: (email: string, password: string) => Promise<void>
  onSignUp: (email: string, password: string) => Promise<unknown>
}

export function LoginPage({ onSignIn, onSignUp }: LoginPageProps) {
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setMessage(null)
    setLoading(true)
    try {
      if (isSignUp) {
        await onSignUp(email, password)
        setMessage('Account created! Check your email for confirmation (if enabled) or sign in now.')
        setIsSignUp(false)
      } else {
        await onSignIn(email, password)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-notion-sidebar dark:bg-notion-bg-dark px-4">
      <div className="w-full max-w-md bg-white dark:bg-notion-sidebar-dark border rounded-xl p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-notion-blue/10 flex items-center justify-center text-notion-blue">
            <Rocket className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-semibold">Upskill Roadmap</h1>
            <p className="text-xs text-notion-text-secondary">
              Notion-style AI & MLOps Course Tracker
            </p>
          </div>
        </div>

        <h2 className="text-lg font-medium mb-4">
          {isSignUp ? 'Create your workspace' : 'Sign in to your workspace'}
        </h2>

        {error && (
          <div className="mb-4 p-3 rounded-md bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm flex items-start gap-2">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {message && (
          <div className="mb-4 p-3 rounded-md bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 text-sm">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-notion-text-secondary mb-1">
              Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-notion-text-secondary absolute left-3 top-2.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="notion-input pl-9"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-notion-text-secondary mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-notion-text-secondary absolute left-3 top-2.5" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="notion-input pl-9"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full notion-btn-primary py-2.5 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {isSignUp ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t text-center text-sm text-notion-text-secondary">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp)
              setError(null)
            }}
            className="text-notion-blue hover:underline font-medium"
          >
            {isSignUp ? 'Sign in' : 'Sign up'}
          </button>
        </div>
      </div>
    </div>
  )
}
