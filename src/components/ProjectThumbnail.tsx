'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Project } from '@/lib/types'

function getFallbackThumbnail(project: Project) {
  const tech = project.tech.join(' ').toLowerCase()

  if (tech.includes('game') || tech.includes('canvas')) return '/project-thumbnails/game-engine.svg'
  if (tech.includes('ai') || tech.includes('fastapi') || tech.includes('machine')) return '/project-thumbnails/ai-generator.svg'
  if (tech.includes('mobile') || tech.includes('native') || tech.includes('fitness')) return '/project-thumbnails/fitness-tracker.svg'
  if (tech.includes('web') || tech.includes('next') || tech.includes('react')) return '/project-thumbnails/portfolio.svg'
  return '/project-thumbnails/study-groups.svg'
}

export default function ProjectThumbnail({
  project,
  sizes,
}: {
  project: Project
  sizes: string
}) {
  const fallback = getFallbackThumbnail(project)
  const [failed, setFailed] = useState(false)
  const thumbnailUrl = project.thumbnail_url?.trim()
  const isLocalThumbnail = thumbnailUrl?.startsWith('/project-thumbnails/')
  const isSecureRemoteThumbnail = thumbnailUrl?.startsWith('https://')
  const src = failed || (!isLocalThumbnail && !isSecureRemoteThumbnail) ? fallback : thumbnailUrl || fallback

  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-[var(--card-bg)]">
      <Image
        src={src}
        alt={`${project.title} project thumbnail`}
        fill
        sizes={sizes}
        unoptimized
        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        onError={() => {
          if (!failed) setFailed(true)
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/[0.03]" />
    </div>
  )
}
