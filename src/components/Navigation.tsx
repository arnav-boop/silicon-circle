'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import ThemeSelector from '@/components/ThemeSelector'
import { useState } from 'react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Explore' },
  { href: '/collab', label: 'Collaborate' },
  { href: '/hackathons', label: 'Events' },
  { href: '/chat', label: 'Community' },
]

export default function Navigation() {
  const pathname = usePathname()
  const { user, signOut } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-5">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-[var(--foreground)]">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent)] text-sm text-[var(--background)]" aria-hidden="true">sc</span>
          <span>silicon circle</span>
        </Link>
        
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${pathname === link.href ? 'bg-[var(--card-bg)] text-[var(--foreground)]' : 'text-[var(--foreground-dim)] hover:bg-[var(--card-bg)] hover:text-[var(--foreground)]'}`}
            >
              {link.label}
            </Link>
          ))}
          
          <span className="mx-2 h-5 w-px bg-[var(--border)]" />
          <ThemeSelector />
          
          {user ? (
            <div className="flex items-center gap-3 sm:gap-4">
              <Link href="/profile" className="rounded-full px-3.5 py-2 text-sm font-medium text-[var(--foreground-dim)] hover:bg-[var(--card-bg)] hover:text-[var(--foreground)]">
                @{user.user_metadata.username || user.email?.split('@')[0] || 'profile'}
              </Link>
              <button onClick={() => signOut()} className="btn-secondary text-sm py-2 px-4">
                Sign out
              </button>
            </div>
          ) : (
            <Link href="/login" className="btn-primary text-sm py-2 px-4">
              Join the circle
            </Link>
          )}
        </div>

        <button 
          onClick={() => setMenuOpen(!menuOpen)} 
          className="lg:hidden rounded-lg border border-[var(--border)] px-3 py-2 text-sm text-[var(--foreground)]"
          style={{ color: 'var(--foreground)' }}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-[var(--border)] px-4 py-3">
          <ThemeSelector />
          <div className="mt-3 grid grid-cols-2 gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`rounded-xl px-3 py-2.5 text-sm font-medium ${pathname === link.href ? 'bg-[var(--card-bg)] text-[var(--foreground)]' : 'text-[var(--foreground-dim)] hover:bg-[var(--card-bg)]'}`}
            >
              {link.label}
            </Link>
          ))}
          </div>
          <div className="pt-2 border-t border-[var(--border)]">
            {user ? (
              <div className="space-y-2">
                <Link href="/profile" onClick={() => setMenuOpen(false)} className="block py-2 text-sm text-[var(--foreground)]">
                  @{user.user_metadata.username || user.email?.split('@')[0] || 'profile'}
                </Link>
                <button onClick={() => { signOut(); setMenuOpen(false) }} className="btn-secondary text-sm py-2 px-4 w-full">
                  Sign out
                </button>
              </div>
            ) : (
              <Link href="/login" onClick={() => setMenuOpen(false)} className="btn-primary text-sm py-2.5 px-4 block text-center">
                Join the circle
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}