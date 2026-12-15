'use client'

import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  
  const { signIn, signUp } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (isLogin) {
        const { error } = await signIn(email, password)
        if (error) {
          setError(error.message)
        } else {
          router.push('/')
        }
      } else {
        if (!username) {
          setError('Username is required')
          setLoading(false)
          return
        }
        const { error } = await signUp(email, password, username)
        if (error) {
          setError(error.message)
        } else {
          setError('Account created. Check your email for verification, then log in.')
          setIsLogin(true)
        }
      }
    } catch (err) {
      setError('An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-10">
      <div className="card p-6 sm:p-9 w-full max-w-md">
        <div className="mb-7">
        <p className="text-sm font-semibold tracking-[0.14em] uppercase text-[var(--accent)] mb-3">Silicon Circle</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)]">
          {isLogin ? 'Welcome back' : 'Make things together'}
        </h1>
        <p className="mt-2 text-sm leading-6 text-[var(--foreground-dim)]">
          {isLogin ? 'Pick up where you left off.' : 'Create a space to share projects and find your people.'}
        </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
            <label htmlFor="username" className="block text-sm mb-1.5 text-[var(--foreground-dim)]">Username</label>
              <input
              id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="input text-base"
              placeholder="your_name"
              autoComplete="username"
              minLength={3}
              maxLength={24}
              pattern="[A-Za-z0-9_]+"
              required
              />
            </div>
          )}
          
          <div>
          <label htmlFor="email" className="block text-sm mb-1.5 text-[var(--foreground-dim)]">Email</label>
            <input
            id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input text-base"
            placeholder="you@example.com"
            autoComplete="email"
              required
            />
          </div>
          
          <div>
          <label htmlFor="password" className="block text-sm mb-1.5 text-[var(--foreground-dim)]">Password</label>
            <input
            id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input text-base"
            placeholder="At least 8 characters"
            autoComplete={isLogin ? 'current-password' : 'new-password'}
            minLength={isLogin ? undefined : 8}
              required
            />
          </div>

          {error && (
            <p role="alert" className="text-[var(--accent)] text-sm">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full text-base py-3"
          >
            {loading ? 'processing...' : isLogin ? '[ login ]' : '[ register ]'}
          </button>
        </form>

        <p className="text-center mt-5 text-sm sm:text-base text-[var(--muted)]">
          {isLogin ? "New here? " : "Already have an account? "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="link font-bold ml-1"
          >
            {isLogin ? 'Create an account' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  )
}