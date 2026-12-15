'use client'

import Navigation from '@/components/Navigation'
import { AuthProvider } from '@/context/AuthContext'
import { ThemeProvider } from '@/context/ThemeContext'

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Navigation />
        <main className="flex-1">{children}</main>
      </AuthProvider>
    </ThemeProvider>
  )
}