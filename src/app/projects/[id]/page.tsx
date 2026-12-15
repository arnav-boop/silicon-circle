'use client'

import Link from 'next/link'
import { use, useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import ProjectThumbnail from '@/components/ProjectThumbnail'
import { createClient, isPlaceholderConfig } from '@/lib/supabase'
import { mockProjects, Project } from '@/lib/types'

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

function safeFileUrl(url: string) {
  if (url.startsWith('/project-build-files/')) return url
  try {
    const parsedUrl = new URL(url)
    return parsedUrl.protocol === 'https:' ? parsedUrl.toString() : null
  } catch {
    return null
  }
}

export default function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { user, username } = useAuth()
  const [supabase] = useState(createClient)
  const sampleProject = mockProjects.find((item) => item.id === id) || null
  const [project, setProject] = useState<Project | null>(sampleProject)
  const [loading, setLoading] = useState(!isPlaceholderConfig && uuidPattern.test(id))
  const [collaboratorCount, setCollaboratorCount] = useState(0)
  const [collaborators, setCollaborators] = useState<string[]>([])
  const [hasJoined, setHasJoined] = useState(false)
  const [collabBusy, setCollabBusy] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const isDatabaseProject = uuidPattern.test(id)

  useEffect(() => {
    if (isPlaceholderConfig || !uuidPattern.test(id)) return

    let active = true
    const loadProject = async () => {
      setLoading(true)
      const { data, error } = await supabase.from('projects').select('*').eq('id', id).maybeSingle()
      if (!active) return
      if (error) {
        console.error('Project details could not be loaded:', error.message)
        setErrorMessage('Project details could not be loaded. Please try again later.')
      } else {
        setProject(data as Project | null)
      }
      setLoading(false)
    }

    void loadProject()
    return () => { active = false }
  }, [id, supabase])

  useEffect(() => {
    if (!isDatabaseProject || isPlaceholderConfig) return

    let active = true
    const loadCollaboration = async () => {
      const { count, error: countError } = await supabase
        .from('project_collaborators')
        .select('*', { count: 'exact', head: true })
        .eq('project_id', id)
      if (!active) return
      if (countError) {
        console.error('Project collaboration details could not be loaded:', countError)
        return
      }
      setCollaboratorCount(count || 0)
      const { data: memberships, error: membersError } = await supabase
        .from('project_collaborators')
        .select('user_id')
        .eq('project_id', id)
      if (!active) return
      if (membersError) {
        console.error('Project collaborators could not be loaded:', membersError)
      } else if (memberships?.length) {
        const { data: profiles, error: profilesError } = await supabase
          .from('profiles')
          .select('username')
          .in('id', memberships.map((member) => member.user_id))
        if (!active) return
        if (profilesError) {
          console.error('Collaborator profiles could not be loaded:', profilesError)
        } else {
          setCollaborators(profiles?.map((profile) => profile.username).filter(Boolean) || [])
        }
      } else {
        setCollaborators([])
      }
      if (user) {
        const { data: membership, error: membershipError } = await supabase
          .from('project_collaborators')
          .select('user_id')
          .eq('project_id', id)
          .eq('user_id', user.id)
          .maybeSingle()
        if (!active) return
        if (membershipError) {
          console.error('Project membership could not be loaded:', membershipError)
          return
        }
        setHasJoined(Boolean(membership))
      } else {
        setHasJoined(false)
      }
    }

    void loadCollaboration()
    return () => { active = false }
  }, [id, isDatabaseProject, supabase, user])

  const toggleCollaboration = async () => {
    if (!user || !project || !isDatabaseProject || isPlaceholderConfig) return
    setCollabBusy(true)
    setErrorMessage('')

    const result = hasJoined
      ? await supabase.from('project_collaborators').delete().eq('project_id', id).eq('user_id', user.id)
      : await supabase.from('project_collaborators').insert({ project_id: id, user_id: user.id })

    if (result.error) {
      console.error('Project collaboration update failed:', result.error.message)
      setErrorMessage('Could not update your collaboration status. Please try again.')
    } else {
      setHasJoined(!hasJoined)
      setCollaboratorCount((count) => Math.max(0, count + (hasJoined ? -1 : 1)))
      setCollaborators((current) => hasJoined
        ? current.filter((name) => name !== username)
        : username && !current.includes(username) ? [...current, username] : current)
    }
    setCollabBusy(false)
  }

  if (loading) {
    return <main className="mx-auto max-w-6xl px-4 py-12 text-sm text-[var(--muted)]">Loading project…</main>
  }

  if (!project) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">Project not found</p>
        <p className="mt-3 text-[var(--foreground-dim)]">{errorMessage || 'This project may have been removed or the link may be incorrect.'}</p>
        <Link href="/projects" className="btn-secondary mt-6 inline-flex px-5 py-3">Back to Explore</Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
      <Link href="/projects" className="mb-5 inline-flex text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)]">← Explore projects</Link>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
          <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)]">
            <ProjectThumbnail project={project} sizes="(max-width: 1024px) 100vw, 70vw" />
          </div>
          <header className="mt-6">
            <div className="flex flex-wrap gap-2">
              {(project.tech || []).map((tech) => (
                <span key={tech} className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--foreground-dim)]">{tech}</span>
              ))}
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">{project.title}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--muted)]">
              <span>Made by <strong className="text-[var(--foreground-dim)]">@{project.author}</strong></span>
              <span>♥ {project.likes || 0}</span>
            </div>
            <p className="mt-5 max-w-3xl whitespace-pre-line text-base leading-7 text-[var(--foreground-dim)]">{project.description}</p>
          </header>

          <section className="mt-10 border-t border-[var(--border)] pt-8" aria-labelledby="bom-heading">
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">Build it yourself</p>
                <h2 id="bom-heading" className="mt-1 text-2xl font-bold text-[var(--foreground)]">Bill of materials</h2>
              </div>
              <span className="text-sm text-[var(--muted)]">{project.bom?.length || 0} items</span>
            </div>
            {project.bom?.length ? (
              <div className="overflow-hidden rounded-xl border border-[var(--border)]">
                <div className="grid grid-cols-[minmax(0,1fr)_90px] gap-4 bg-[var(--card-bg)] px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--muted)] sm:grid-cols-[minmax(0,1fr)_110px_minmax(0,1fr)]">
                  <span>Item</span><span>Quantity</span><span className="hidden sm:block">Notes</span>
                </div>
                {project.bom.map((item, index) => (
                  <div key={`${item.item}-${index}`} className="grid grid-cols-[minmax(0,1fr)_90px] gap-4 border-t border-[var(--border)] px-4 py-3 text-sm sm:grid-cols-[minmax(0,1fr)_110px_minmax(0,1fr)]">
                    <span className="font-medium text-[var(--foreground)]">{item.item}</span>
                    <span className="text-[var(--foreground-dim)]">{item.quantity}</span>
                    <span className="col-span-2 text-[var(--muted)] sm:col-span-1">{item.notes || '—'}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-[var(--border)] px-4 py-6 text-sm text-[var(--muted)]">The creator hasn’t added a parts or tools list yet.</div>
            )}
          </section>

          <section className="mt-10 border-t border-[var(--border)] pt-8" aria-labelledby="files-heading">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">Downloads</p>
            <h2 id="files-heading" className="mt-1 text-2xl font-bold text-[var(--foreground)]">Files & resources</h2>
            {project.files?.length ? (
              <ul className="mt-4 space-y-3">
                {project.files.map((file, index) => {
                  const href = safeFileUrl(file.url)
                  if (!href) return null
                  return (
                    <li key={`${file.name}-${index}`} className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-semibold text-[var(--foreground)]">{file.name}</p>
                        <p className="mt-1 text-sm text-[var(--muted)]">{file.description || file.file_type || 'Project resource'}</p>
                      </div>
                      <a href={href} download={href.startsWith('/')} target={href.startsWith('https://') ? '_blank' : undefined} rel={href.startsWith('https://') ? 'noopener noreferrer' : undefined} className="btn-secondary inline-flex justify-center px-4 py-2 text-sm">Download ↗</a>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <div className="mt-4 rounded-xl border border-dashed border-[var(--border)] px-4 py-6 text-sm text-[var(--muted)]">No build files have been shared yet.</div>
            )}
          </section>

          <section className="mt-10 border-t border-[var(--border)] pt-8" aria-labelledby="steps-heading">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">From idea to first prototype</p>
            <h2 id="steps-heading" className="mt-1 text-2xl font-bold text-[var(--foreground)]">Build guide</h2>
            {project.build_steps?.length ? (
              <ol className="mt-5 space-y-4">
                {project.build_steps.map((step, index) => (
                  <li key={`${index}-${step}`} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/15 text-sm font-bold text-[var(--accent)]">{index + 1}</span>
                    <p className="pt-1 text-sm leading-6 text-[var(--foreground-dim)]">{step}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="mt-4 rounded-xl border border-dashed border-[var(--border)] px-4 py-6 text-sm text-[var(--muted)]">The creator hasn’t written build steps yet.</div>
            )}
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <section className="card p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">Make it together</p>
            <h2 className="mt-2 text-xl font-bold text-[var(--foreground)]">Join this build</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--foreground-dim)]">Join the project’s build crew to show you’re interested in helping improve, test, or document it.</p>
            {user ? (
              <button
                type="button"
                onClick={toggleCollaboration}
                disabled={!isDatabaseProject || isPlaceholderConfig || collabBusy}
                className={`${hasJoined ? 'btn-secondary' : 'btn-primary'} mt-5 w-full px-4 py-3 disabled:cursor-not-allowed disabled:opacity-60`}
              >
                {collabBusy ? 'Updating…' : hasJoined ? 'You’re on this build ✓' : 'I want to collaborate'}
              </button>
            ) : (
              <Link href="/login" className="btn-primary mt-5 inline-flex w-full justify-center px-4 py-3">Sign in to collaborate</Link>
            )}
            {!isDatabaseProject && user && <p className="mt-3 text-xs text-[var(--muted)]">Sample project: collaboration sign-ups are enabled when a project is published.</p>}
            <div className="mt-5 border-t border-[var(--border)] pt-4 text-sm text-[var(--muted)]">
              {collaboratorCount} {collaboratorCount === 1 ? 'builder' : 'builders'} interested
            </div>
            {collaborators.length > 0 && (
              <p className="mt-2 text-xs leading-5 text-[var(--muted)]">Building together: {collaborators.map((name) => `@${name}`).join(', ')}</p>
            )}
            {project.url && safeFileUrl(project.url) && (
              <a href={safeFileUrl(project.url) || undefined} target="_blank" rel="noopener noreferrer" className="mt-4 block text-center text-sm font-semibold text-[var(--accent)] hover:underline">Open live project ↗</a>
            )}
            {errorMessage && <p role="alert" className="mt-4 text-sm text-red-400">{errorMessage}</p>}
          </section>
          <p className="mt-4 px-1 text-xs leading-5 text-[var(--muted)]">Be kind, credit contributors, and check links and downloads before opening them.</p>
        </aside>
      </div>
    </main>
  )
}
