'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { Project, mockProjects } from '@/lib/types'
import { createClient, isPlaceholderConfig } from '@/lib/supabase'
import ProjectThumbnail from '@/components/ProjectThumbnail'

const categories = ['All projects', 'Web & apps', 'AI & data', 'Games', 'Mobile']

function matchesCategory(project: Project, category: string) {
  if (category === 'All projects') return true

  const tech = project.tech.join(' ').toLowerCase()
  const titleAndDescription = `${project.title} ${project.description}`.toLowerCase()

  if (category === 'Web & apps') return /\b(web|react|next|javascript|typescript|html|css|portfolio)\b/.test(tech + titleAndDescription)
  if (category === 'AI & data') return /\b(ai|ml|machine learning|data|image generator|fastapi)\b/.test(tech + titleAndDescription)
  if (category === 'Games') return /\b(game|games|canvas|unity|godot)\b/.test(tech + titleAndDescription)
  if (category === 'Mobile') return /\b(mobile|react native|ios|android|fitness)\b/.test(tech + titleAndDescription)

  return true
}

export default function Home() {
  const [supabase] = useState(createClient)
  const [projects, setProjects] = useState<Project[]>(mockProjects)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All projects')
  const [sortBy, setSortBy] = useState<'popular' | 'newest'>('popular')
  const [loading, setLoading] = useState(!isPlaceholderConfig)
  const [sampleMessage, setSampleMessage] = useState('')

  useEffect(() => {
    if (isPlaceholderConfig) return

    let active = true
    const loadProjects = async () => {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .order('created_at', { ascending: false })

        if (!active) return
        if (error) {
          console.error('Failed to load projects:', error.message)
          setProjects(mockProjects)
          setSampleMessage('Showing a few community favorites while projects load.')
        } else if (data?.length) {
          setProjects(data as Project[])
        }
      } catch (error) {
        if (!active) return
        console.error('Failed to load projects:', error)
        setProjects(mockProjects)
        setSampleMessage('Showing a few community favorites while projects load.')
      } finally {
        if (active) setLoading(false)
      }
    }

    void loadProjects()
    return () => { active = false }
  }, [supabase])

  const visibleProjects = useMemo(() => {
    const query = search.trim().toLowerCase()
    return projects
      .filter((project) => {
        const matchesSearch = !query || [
          project.title,
          project.description,
          project.author,
          ...(project.tech || []),
        ].some((value) => value.toLowerCase().includes(query))

        return matchesSearch && matchesCategory(project, category)
      })
      .sort((a, b) => sortBy === 'popular'
        ? (b.likes || 0) - (a.likes || 0)
        : new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
  }, [projects, search, category, sortBy])

  return (
    <div className="min-h-screen">
      <section className="border-b border-[var(--border)] bg-[var(--card-bg)]">
        <div className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-14">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">Made by young creators</p>
              <h1 className="text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
                Find your next <span className="text-[var(--accent)]">favorite project.</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--foreground-dim)] sm:text-lg">
                Explore things people are making, get inspired, and find your people to build with.
              </p>
            </div>
            <Link href="/projects" className="btn-primary inline-flex shrink-0 items-center justify-center gap-2 px-5 py-3">
              Share your project <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <label className="relative block flex-1">
              <span className="sr-only">Search projects</span>
              <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-[var(--muted)]" aria-hidden="true">⌕</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search projects, creators, or tools"
                className="input h-12 pl-11"
              />
            </label>
            <Link href="/collab" className="btn-secondary inline-flex h-12 items-center justify-center px-5">
              Find a collaborator
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Project discovery" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter projects by category">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  category === item
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[#18181b]'
                    : 'border-[var(--border)] bg-[var(--card-bg)] text-[var(--foreground-dim)] hover:text-[var(--foreground)]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-[var(--muted)]">
              {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}
              {sampleMessage && <span className="ml-2">{sampleMessage}</span>}
            </p>
            <label className="flex shrink-0 items-center gap-2 text-sm text-[var(--muted)]">
              <span>Sort</span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value as 'popular' | 'newest')}
                className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-3 py-2 text-[var(--foreground)]"
                aria-label="Sort projects"
              >
                <option value="popular">Popular</option>
                <option value="newest">Newest</option>
              </select>
            </label>
          </div>
        </div>

        {loading && projects.length === 0 ? (
          <p className="py-16 text-center text-sm text-[var(--muted)]">Loading projects…</p>
        ) : visibleProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleProjects.map((project) => (
              <article key={project.id} className="group min-w-0">
                <Link
                  href={project.url || '/projects'}
                  target={project.url ? '_blank' : undefined}
                  rel={project.url ? 'noopener noreferrer' : undefined}
                  className="block overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] focus-visible:outline-offset-4"
                  aria-label={`View ${project.title}${project.url ? ' project link' : ' in project gallery'}`}
                >
                  <ProjectThumbnail
                    key={`${project.id}-${project.thumbnail_url || ''}`}
                    project={project}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  />
                </Link>
                <div className="flex items-start gap-3 pt-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/15 text-xs font-bold uppercase text-[var(--accent)]" aria-hidden="true">
                    {project.author.slice(0, 2)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link href={project.url || '/projects'} target={project.url ? '_blank' : undefined} rel={project.url ? 'noopener noreferrer' : undefined} className="line-clamp-1 font-semibold text-[var(--foreground)] hover:text-[var(--accent)]">
                      {project.title}
                    </Link>
                    <p className="mt-1 truncate text-sm text-[var(--muted)]">by @{project.author}</p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="flex min-w-0 gap-1.5 overflow-hidden">
                        {(project.tech || []).slice(0, 2).map((tech) => (
                          <span key={tech} className="truncate rounded-md bg-[var(--background)] px-2 py-1 text-xs text-[var(--foreground-dim)]">{tech}</span>
                        ))}
                      </div>
                      <span className="shrink-0 text-xs text-[var(--muted)]" aria-label={`${project.likes || 0} appreciations`}>♥ {project.likes || 0}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] px-5 py-16 text-center">
            <h2 className="text-lg font-semibold text-[var(--foreground)]">No projects match that search yet.</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">Try another search or explore a different category.</p>
            <button type="button" onClick={() => { setSearch(''); setCategory('All projects') }} className="btn-secondary mt-5 px-4 py-2">Clear filters</button>
          </div>
        )}

        <section className="mt-14 rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-6 sm:flex sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">Build together</p>
            <h2 className="mt-2 text-xl font-bold text-[var(--foreground)]">Got an idea that needs a teammate?</h2>
            <p className="mt-2 text-sm text-[var(--foreground-dim)]">Post a collaboration idea and invite other creators in.</p>
          </div>
          <Link href="/collab" className="btn-secondary mt-5 inline-flex justify-center px-5 py-3 sm:mt-0">Explore collaborations →</Link>
        </section>
      </section>
    </div>
  )
}
