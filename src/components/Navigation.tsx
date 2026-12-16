'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { useState } from 'react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Explore' },
  { href: '/hackathons', label: 'Events' },
  { href: '/chat', label: 'Community' },
]

export default function Navigation() {
  const pathname = usePathname()
  const { user, signOut } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const isActive = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))

  return (
    <nav className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-5">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 text-sm font-black uppercase tracking-[0.08em] text-[var(--foreground)] sm:text-base" aria-label="Silicon Circle home">
          <Image src="/icon.png" alt="" width={36} height={36} priority className="site-logo-mark h-9 w-9 shrink-0" />
          <span className="truncate">Silicon Circle</span>
        </Link>
        
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? 'page' : undefined}
              className={`border-b-2 px-3 py-2 text-sm font-semibold transition-colors ${isActive(link.href) ? 'border-[var(--accent)] text-[var(--foreground)]' : 'border-transparent text-[var(--foreground-dim)] hover:border-[var(--foreground)] hover:text-[var(--foreground)]'}`}
            >
              {link.label}
            </Link>
          ))}
          
          <span className="mx-2 h-5 w-px bg-[var(--border)]" aria-hidden="true" />
          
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
          className="nav-menu-button lg:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="lg:hidden border-t border-[var(--border)] bg-[var(--background)] px-4 py-3">
          <div className="mt-3 grid grid-cols-2 gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              aria-current={isActive(link.href) ? 'page' : undefined}
              className={`border px-3 py-2.5 text-sm font-semibold ${isActive(link.href) ? 'border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]' : 'border-[var(--border)] text-[var(--foreground-dim)] hover:border-[var(--foreground)] hover:text-[var(--foreground)]'}`}
            >
              {link.label}
            </Link>
          ))}
          </div>
          <div className="pt-2 border-t border-[var(--border)]">
            {user ? (
              <div className="space-y-2">
                <Link href="/profile" onClick={() => setMenuOpen(false)} className="block break-all py-2 text-sm text-[var(--foreground)]">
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