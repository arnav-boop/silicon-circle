'use client'

import Navigation from '@/components/Navigation'
import { AuthProvider } from '@/context/AuthContext'

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider>
      <Navigation />
      <main className="flex-1">{children}</main>
    </AuthProvider>
  )
}