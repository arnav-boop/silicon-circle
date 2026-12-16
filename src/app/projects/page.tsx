'use client'

import { Project, ProjectBomItem, ProjectFile, mockProjects } from '@/lib/types'
import { useState, useEffect } from 'react'
import { useAuth } from '@/context/AuthContext'
import { createClient, isPlaceholderConfig } from '@/lib/supabase'
import Link from 'next/link'
import ProjectThumbnail from '@/components/ProjectThumbnail'

interface ProjectForm {
  title: string
  description: string
  tech: string
  url: string
  thumbnail_url: string
  bom: string
  files: string
  build_steps: string
}

const emptyProjectForm: ProjectForm = {
  title: '',
  description: '',
  tech: '',
  url: '',
  thumbnail_url: '',
  bom: '',
  files: '',
  build_steps: '',
}

export default function ProjectsPage() {
  const { user, username } = useAuth()
  const supabase = createClient()
  const [projects, setProjects] = useState<Project[]>(isPlaceholderConfig ? mockProjects : [])
  const [loading, setLoading] = useState(!isPlaceholderConfig)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [isSampleGallery, setIsSampleGallery] = useState(isPlaceholderConfig)
  const [errorMessage, setErrorMessage] = useState('')
  const [form, setForm] = useState<ProjectForm>(emptyProjectForm)

  const fetchProjects = async () => {
    setLoading(true)
    setErrorMessage('')
    if (isPlaceholderConfig) {
      setProjects(mockProjects)
      setIsSampleGallery(true)
      setLoading(false)
      return
    }

    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Fetch projects error:', error.message)
      setProjects(mockProjects)
      setIsSampleGallery(true)
      setErrorMessage('Showing sample projects because the project gallery is temporarily unavailable.')
    } else if (data) {
      setProjects(data.length ? data as Project[] : mockProjects)
      setIsSampleGallery(data.length === 0)
    }
    setLoading(false)
  }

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
          console.error('Fetch projects error:', error.message)
          setProjects(mockProjects)
          setIsSampleGallery(true)
          setErrorMessage('Showing sample projects because the project gallery is temporarily unavailable.')
        } else if (data) {
          setProjects(data.length ? data as Project[] : mockProjects)
          setIsSampleGallery(data.length === 0)
        }
      } catch (error) {
        if (!active) return
        console.error('Fetch projects error:', error)
        setProjects(mockProjects)
        setIsSampleGallery(true)
        setErrorMessage('Showing sample projects because the project gallery is temporarily unavailable.')
      } finally {
        if (active) setLoading(false)
      }
    }

    void loadProjects()
    return () => { active = false }
  }, [])

  const allTech = Array.from(new Set(projects.flatMap(p => p.tech || []))).sort()
  
  const filteredProjects = projects.filter(p => {
    const techMatch = filter === 'all' || (p.tech && p.tech.includes(filter))
    const searchMatch = !search || 
      p.title.toLowerCase().includes(search.toLowerCase()) || 
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.author.toLowerCase().includes(search.toLowerCase()) ||
      (p.tech || []).some(tech => tech.toLowerCase().includes(search.toLowerCase()))
    return techMatch && searchMatch
  })

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form.title.trim() || !form.description.trim()) return

    let thumbnailUrl = ''
    if (form.thumbnail_url.trim()) {
      try {
        const parsedThumbnailUrl = new URL(form.thumbnail_url.trim())
        if (parsedThumbnailUrl.protocol !== 'https:') {
          setErrorMessage('Thumbnail links need to use HTTPS.')
          return
        }
        thumbnailUrl = parsedThumbnailUrl.toString()
      } catch {
        setErrorMessage('Enter a valid HTTPS thumbnail link.')
        return
      }
    }

    const bom: ProjectBomItem[] = form.bom
      .split('\n')
      .map((line) => line.split('|').map((part) => part.trim()))
      .filter(([item, quantity]) => Boolean(item && quantity))
      .map(([item, quantity, notes]) => ({ item, quantity, notes }))

    const files: ProjectFile[] = []
    for (const [index, line] of form.files.split('\n').entries()) {
      if (!line.trim()) continue
      const [name, rawUrl, description] = line.split('|').map((part) => part.trim())
      if (!name || !rawUrl) {
        setErrorMessage(`File row ${index + 1} needs a name and HTTPS URL, separated with |.`)
        return
      }
      try {
        const parsedUrl = new URL(rawUrl)
        if (parsedUrl.protocol !== 'https:') throw new Error('HTTPS required')
        files.push({ name, url: parsedUrl.toString(), description, file_type: 'Build file' })
      } catch {
        setErrorMessage(`File row ${index + 1} needs a valid HTTPS URL.`)
        return
      }
    }

    const buildSteps = form.build_steps
      .split('\n')
      .map((step) => step.trim())
      .filter(Boolean)

    const techArray = form.tech
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0)

    const authorName = username || user?.email?.split('@')[0] || 'anonymous'

    const { error } = await supabase.from('projects').insert({
      title: form.title.trim(),
      description: form.description.trim(),
      tech: techArray,
      author: authorName,
      url: form.url.trim(),
      thumbnail_url: thumbnailUrl,
      bom,
      files,
      build_steps: buildSteps,
      likes: 0
    })

    if (error) {
      setErrorMessage(`Couldn't share your project: ${error.message}`)
    } else {
      setForm(emptyProjectForm)
      setShowModal(false)
      fetchProjects()
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">Explore</p>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">Projects made by teens</h1>
          <p className="mt-2 text-sm text-[var(--foreground-dim)]">Find a build you love. Open it for the parts list, files, and how-to.</p>
        </div>
        {user && (
          <button onClick={() => setShowModal(true)} className="btn-primary text-base py-3 px-5 self-start sm:self-auto">
            Share a project <span aria-hidden="true">↗</span>
          </button>
        )}
      </div>

      {isSampleGallery && (
        <div className="mb-6 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] px-4 py-3 text-sm text-[var(--foreground-dim)]">
          {errorMessage || 'A little inspiration to get you started — these are sample projects.'}
        </div>
      )}
      {!isSampleGallery && errorMessage && (
        <p role="alert" className="mb-5 text-sm text-[var(--accent)]">{errorMessage}</p>
      )}

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search projects, people, or tools..."
          aria-label="Search projects, people, or tools"
          className="input w-full sm:max-w-md text-base"
        />
        <span className="text-sm text-[var(--muted)]">{filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}</span>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <p className="text-base text-[var(--muted)]">{'>'} loading projects...</p>
        </div>
      ) : (
        <>
          <div className="mb-4 flex gap-2 overflow-x-auto pb-2 sm:mb-6 sm:flex-wrap sm:overflow-visible sm:pb-0" role="group" aria-label="Filter projects by technology">
            <button
              onClick={() => setFilter('all')}
              className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            >
              All projects
            </button>
            {allTech.map(tech => (
              <button
                key={tech}
                onClick={() => setFilter(tech)}
                className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm ${filter === tech ? 'btn-primary' : 'btn-secondary'}`}
              >
                {tech}
              </button>
            ))}
          </div>

          {filteredProjects.length === 0 ? (
            <div className="card py-14 px-6 text-center">
              <p className="text-lg font-semibold text-[var(--foreground)]">No projects found</p>
              <p className="mt-2 text-sm text-[var(--muted)]">Try another search or clear the current filter.</p>
              <button onClick={() => { setSearch(''); setFilter('all') }} className="btn-secondary mt-5 px-4 py-2 text-sm">Clear filters</button>
            </div>
          ) : <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProjects.map((project) => (
              <article key={project.id} className="group min-w-0">
                <Link
                  href={`/projects/${project.id}`}
                  className="block overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)]"
                  aria-label={`View ${project.title} build details`}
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
                    <Link href={`/projects/${project.id}`} className="line-clamp-1 font-semibold text-[var(--foreground)] hover:text-[var(--accent)]">
                      {project.title}
                    </Link>
                    <p className="mt-1 truncate text-sm text-[var(--muted)]">by @{project.author}</p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="flex min-w-0 gap-1.5 overflow-hidden">
                        {(project.tech || []).slice(0, 2).map((tech) => (
                          <span key={tech} className="truncate rounded-md bg-[var(--card-bg)] px-2 py-1 text-xs text-[var(--foreground-dim)]">{tech}</span>
                        ))}
                      </div>
                      <span className="shrink-0 text-xs text-[var(--muted)]">♥ {project.likes || 0}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>}
        </>
      )}

      {!user && (
        <div className="card mt-8 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="text-lg font-semibold text-[var(--foreground)]">Your project belongs here.</h2>
            <p className="mt-1 text-sm text-[var(--foreground-dim)]">Join the circle to share what you’re making and meet people to build with.</p>
          </div>
          <Link href="/login" className="btn-primary inline-flex items-center justify-center gap-2 px-5 py-3 text-sm">Join the community <span aria-hidden="true">→</span></Link>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowModal(false)
        }}>
          <div role="dialog" aria-modal="true" aria-labelledby="share-project-title" className="card p-6 sm:p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--accent)]">Show us what you’re making</p>
                  <h2 id="share-project-title" className="text-2xl font-bold text-[var(--foreground)] mt-1">Share a project</h2>
                </div>
              <button type="button" aria-label="Close dialog" onClick={() => setShowModal(false)} className="text-[var(--muted)] hover:text-[var(--foreground)] text-xl">
                ✕
              </button>
            </div>

              <div>
                <label htmlFor="project-title" className="block text-sm text-[var(--foreground-dim)] mb-1">Project name</label>
                <input
                  id="project-title"
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="What are you building?"
                  className="input w-full"
                  maxLength={80}
                  required
                />
              </div>

              <div>
                <label htmlFor="project-description" className="block text-sm text-[var(--foreground-dim)] mb-1">What does it do?</label>
                <textarea
                  id="project-description"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Tell people what makes it fun or useful."
                  className="input w-full h-24 resize-none"
                  maxLength={500}
                  required
                />
              </div>

              <div>
                <label htmlFor="project-tech" className="block text-sm text-[var(--foreground-dim)] mb-1">Tools and technologies</label>
                <input
                  id="project-tech"
                  type="text"
                  value={form.tech}
                  onChange={(e) => setForm({ ...form, tech: e.target.value })}
                  placeholder="Python, Figma, Arduino..."
                  className="input w-full"
                  maxLength={120}
                />
              </div>

              <div>
                <label htmlFor="project-url" className="block text-sm text-[var(--foreground-dim)] mb-1">Project link <span className="text-[var(--muted)]">(optional)</span></label>
                <input
                  id="project-url"
                  type="url"
                  value={form.url}
                  onChange={(e) => setForm({ ...form, url: e.target.value })}
                  placeholder="https://your-project.com"
                  className="input w-full"
                />
              </div>

              <div>
                <label htmlFor="project-thumbnail" className="block text-sm text-[var(--foreground-dim)] mb-1">Thumbnail image URL <span className="text-[var(--muted)]">(optional, HTTPS)</span></label>
                <input
                  id="project-thumbnail"
                  type="url"
                  value={form.thumbnail_url}
                  onChange={(e) => setForm({ ...form, thumbnail_url: e.target.value })}
                  placeholder="https://..."
                  className="input w-full"
                />
                <p className="mt-1 text-xs text-[var(--muted)]">A wide preview image helps your project stand out in the gallery.</p>
              </div>

              <div>
                <label htmlFor="project-bom" className="block text-sm text-[var(--foreground-dim)] mb-1">BOM / tools list <span className="text-[var(--muted)]">(one item per line)</span></label>
                <textarea
                  id="project-bom"
                  value={form.bom}
                  onChange={(e) => setForm({ ...form, bom: e.target.value })}
                  placeholder={'Item | Quantity | Notes\nArduino Nano | 1 | Any compatible board'}
                  className="input h-24 w-full resize-y"
                  maxLength={4000}
                />
              </div>

              <div>
                <label htmlFor="project-files" className="block text-sm text-[var(--foreground-dim)] mb-1">Build files <span className="text-[var(--muted)]">(name | HTTPS URL | description)</span></label>
                <textarea
                  id="project-files"
                  value={form.files}
                  onChange={(e) => setForm({ ...form, files: e.target.value })}
                  placeholder={'Starter code | https://example.com/starter.zip | Optional starter files'}
                  className="input h-20 w-full resize-y"
                  maxLength={4000}
                />
              </div>

              <div>
                <label htmlFor="project-steps" className="block text-sm text-[var(--foreground-dim)] mb-1">Build guide <span className="text-[var(--muted)]">(one step per line)</span></label>
                <textarea
                  id="project-steps"
                  value={form.build_steps}
                  onChange={(e) => setForm({ ...form, build_steps: e.target.value })}
                  placeholder={'Gather your parts and tools.\nAssemble the first prototype.'}
                  className="input h-28 w-full resize-y"
                  maxLength={6000}
                />
              </div>

              {errorMessage && <p role="alert" className="text-sm text-[var(--accent)]">{errorMessage}</p>}

              <div className="flex gap-3 pt-2">
                <button type="submit" className="btn-primary flex-1">
                  Share project
                </button>
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary px-4">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}