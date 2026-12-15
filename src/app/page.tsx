'use client'

import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import { mockHackathons, mockProjects } from '@/lib/types'

const communityPaths = [
  {
    href: '/projects',
    eyebrow: 'Show your work',
    title: 'Explore projects',
    description: 'Find experiments, useful tools, games, and apps made by teens.',
  },
  {
    href: '/collab',
    eyebrow: 'Find your team',
    title: 'Collaborate',
    description: 'Share an idea, offer a skill, and turn a side project into something real.',
  },
  {
    href: '/chat',
    eyebrow: 'Talk it through',
    title: 'Join the conversation',
    description: 'Get help, share what you’re learning, and meet people who build.',
  },
]

const learningTracks = [
  { label: 'Web & apps', count: 'Build for the browser' },
  { label: 'AI & data', count: 'Explore intelligent ideas' },
  { label: 'Game dev', count: 'Make worlds to play in' },
  { label: 'Hardware', count: 'Bring code into the real world' },
]

export default function Home() {
  const { user } = useAuth()

  return (
    <div className="overflow-hidden">
      <section className="relative border-b border-[var(--border)]">
        <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
          <div className="absolute left-[8%] top-16 h-64 w-64 rounded-full bg-[var(--accent)] opacity-[0.07] blur-3xl" />
          <div className="absolute right-[5%] top-10 h-72 w-72 rounded-full bg-sky-400 opacity-[0.06] blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card-bg)] px-3 py-1.5 text-sm text-[var(--foreground-dim)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              A community for teen builders
            </div>
            <h1 className="max-w-3xl text-5xl font-bold leading-[0.98] tracking-tight text-[var(--foreground)] sm:text-6xl lg:text-7xl">
              Make something.<br />
              <span className="text-[var(--accent)]">Find your people.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--foreground-dim)] sm:text-xl">
              Share what you’re building, get thoughtful feedback, and meet teens who want to create alongside you.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {user ? (
                <Link href="/projects" className="btn-primary inline-flex items-center justify-center px-5 py-3.5">
                  Explore the community <span aria-hidden="true" className="ml-2">→</span>
                </Link>
              ) : (
                <Link href="/login" className="btn-primary inline-flex items-center justify-center px-5 py-3.5">
                  Join the circle <span aria-hidden="true" className="ml-2">→</span>
                </Link>
              )}
              <Link href="/collab" className="btn-secondary inline-flex items-center justify-center px-5 py-3.5">
                Find collaborators
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--muted)]">
              <span>Built for teens</span>
              <span>Show work, not status</span>
              <span>Learn together</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-[28px] bg-[var(--accent)] opacity-[0.04] blur-2xl" />
            <div className="relative rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] p-4 shadow-2xl sm:p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">Project of the week</p>
                  <h2 className="mt-1 text-xl font-bold text-[var(--foreground)]">{mockProjects[2].title}</h2>
                </div>
                <div className="rounded-full border border-[var(--border)] px-3 py-1 text-sm text-[var(--muted)]">♥ {mockProjects[2].likes}</div>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--border)] bg-[#17171b]">
                <div className="absolute inset-0 opacity-60" style={{ backgroundImage: 'linear-gradient(rgba(163,230,53,.09) 1px, transparent 1px), linear-gradient(90deg, rgba(163,230,53,.09) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
                <div className="absolute left-[12%] top-[18%] h-[64%] w-[76%] rounded-xl border border-[var(--accent)]/30 bg-[#101014] p-4 shadow-[0_20px_50px_rgba(0,0,0,.35)]">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#ff6b6b]" />
                    <span className="h-2 w-2 rounded-full bg-[#ffd43b]" />
                    <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                  </div>
                  <div className="mt-5 space-y-3">
                    <div className="h-3 w-2/3 rounded-full bg-[var(--accent)]/45" />
                    <div className="h-2.5 w-full rounded-full bg-white/10" />
                    <div className="h-2.5 w-[82%] rounded-full bg-white/10" />
                    <div className="grid grid-cols-3 gap-2 pt-3">
                      <div className="aspect-square rounded-lg bg-sky-400/20" />
                      <div className="aspect-square rounded-lg bg-violet-400/20" />
                      <div className="aspect-square rounded-lg bg-[var(--accent)]/20" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm text-[var(--foreground-dim)]">{mockProjects[2].description}</p>
                  <p className="mt-2 text-sm text-[var(--muted)]">Made by @{mockProjects[2].author}</p>
                </div>
                <Link href="/projects" className="shrink-0 text-sm font-semibold text-[var(--accent)] hover:underline">View project ↗</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">Start anywhere</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">There’s a place for your curiosity</h2>
          </div>
          <Link href="/projects" className="hidden text-sm font-semibold text-[var(--foreground-dim)] hover:text-[var(--foreground)] sm:block">Browse everything →</Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {communityPaths.map((path) => (
            <Link key={path.href} href={path.href} className="card group p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">{path.eyebrow}</p>
              <h3 className="mt-4 text-xl font-bold text-[var(--foreground)]">{path.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--foreground-dim)]">{path.description}</p>
              <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4 text-sm font-semibold text-[var(--muted)]">
                <span>Explore</span>
                <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--border)] bg-[var(--card-bg)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">Learn by building</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">Follow an idea, not a curriculum</h2>
              <p className="mt-4 max-w-md text-base leading-7 text-[var(--foreground-dim)]">
                Pick a project, ask for help, learn a tool, and share the result. You don’t need to be an expert to begin.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {learningTracks.map((track) => (
                <Link key={track.label} href="/projects" className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5 transition-colors hover:border-[var(--accent)]/50">
                  <p className="font-bold text-[var(--foreground)]">{track.label}</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{track.count}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="card relative overflow-hidden p-7 sm:p-10">
          <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-[var(--accent)] opacity-[0.07] blur-3xl" aria-hidden="true" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">Next up</p>
              <h2 className="mt-2 text-2xl font-bold text-[var(--foreground)] sm:text-3xl">{mockHackathons[0].title}</h2>
              <p className="mt-2 text-sm text-[var(--foreground-dim)]">{mockHackathons[0].description}</p>
            </div>
            <Link href="/hackathons" className="btn-primary inline-flex shrink-0 items-center justify-center px-5 py-3">See events</Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>Silicon Circle · Made for teen creators</p>
          <div className="flex gap-5">
            <Link href="/projects" className="hover:text-[var(--foreground)]">Projects</Link>
            <Link href="/collab" className="hover:text-[var(--foreground)]">Collaborate</Link>
            <Link href="/chat" className="hover:text-[var(--foreground)]">Community</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
