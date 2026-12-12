import { useEffect, useState } from 'react'
import { FLAGSHIP_PROJECTS, type WorkImagePlaceholder } from './workProjects'
import './WorkSection.css'

interface WorkImageCardProps {
  item: WorkImagePlaceholder
  onExpand: () => void
}

interface ExpandedTarget {
  projectIndex: number
  imageIndex: number
}

function ImagePlaceholderSurface({ item }: { item: WorkImagePlaceholder }) {
  return (
    <div className="work-placeholder" aria-hidden="true">
      <svg
        className="work-placeholder-lines"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <line x1="0" y1="0" x2="100" y2="100" />
        <line x1="100" y1="0" x2="0" y2="100" />
      </svg>
      <span className="work-placeholder-index">{item.index}</span>
    </div>
  )
}

function WorkImageCard({ item, onExpand }: WorkImageCardProps) {
  const [hasError, setHasError] = useState(false)
  const hasRealSrc = Boolean(item.src) && !hasError

  return (
    <button
      type="button"
      className={`work-image-card work-image-card--${item.slot}`}
      onClick={onExpand}
      aria-label={`Expand ${item.alt} fullscreen`}
    >
      {hasRealSrc ? (
        <img
          className="work-image-media"
          src={item.src}
          alt={item.alt}
          loading="lazy"
          onError={() => setHasError(true)}
        />
      ) : (
        <ImagePlaceholderSurface item={item} />
      )}

      <span className="work-expand-icon" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M9.5 2.5h4v4M13.5 2.5L9 7M6.5 13.5h-4v-4M2.5 13.5L7 9" />
        </svg>
      </span>
    </button>
  )
}

export default function WorkSection() {
  const [expanded, setExpanded] = useState<ExpandedTarget | null>(null)
  const [fullscreenError, setFullscreenError] = useState(false)

  const activeProject =
    expanded !== null ? FLAGSHIP_PROJECTS[expanded.projectIndex] ?? null : null
  const activeImage =
    activeProject && expanded !== null
      ? activeProject.images[expanded.imageIndex] ?? null
      : null

  const openFullscreen = (projectIndex: number, imageIndex: number) => {
    setFullscreenError(false)
    setExpanded({ projectIndex, imageIndex })
  }

  const closeFullscreen = () => {
    setExpanded(null)
  }

  useEffect(() => {
    if (expanded === null) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpanded(null)
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const delta = e.key === 'ArrowRight' ? 1 : -1
        setFullscreenError(false)
        setExpanded((prev) => {
          if (prev === null) return null
          const count = FLAGSHIP_PROJECTS[prev.projectIndex]?.images.length ?? 3
          return {
            projectIndex: prev.projectIndex,
            imageIndex: (prev.imageIndex + delta + count) % count,
          }
        })
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [expanded])

  return (
    <section
      id="works"
      className="work-section"
      aria-label="Flagship Projects"
    >
      {FLAGSHIP_PROJECTS.map((project, projectIndex) => {
        const [heroImage, portraitImage, detailImage] = project.images
        const titleId = `${project.id}-heading`

        return (
          <article
            key={project.id}
            id={project.id}
            className="work-project-band"
            aria-labelledby={titleId}
          >
            <div className={`work-stage work-stage--${project.textAlign}`}>
              {/* Editorial Axis: Aligned text stacked directly above Image 02 */}
              <div className="work-editorial-axis">
                <div className="work-text-col">
                  <h2 id={titleId} className="work-title">
                    {project.title}
                  </h2>
                  <p className="work-hook">{project.hook}</p>
                  <p className="work-description">{project.description}</p>

                  {project.links.length > 0 && (
                    <div className="work-links">
                      {project.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="work-link"
                        >
                          <span>{link.label}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <div className="work-portrait-wrap">
                  <WorkImageCard
                    item={portraitImage}
                    onExpand={() => openFullscreen(projectIndex, 1)}
                  />
                </div>
              </div>

              {/* Staggered Media Axis: Image 01 (wide) + Image 03 (gutter-aligned, narrower) */}
              <div className="work-media-axis">
                <div className="work-hero-wrap">
                  <WorkImageCard
                    item={heroImage}
                    onExpand={() => openFullscreen(projectIndex, 0)}
                  />
                </div>

                <div className="work-detail-wrap">
                  <WorkImageCard
                    item={detailImage}
                    onExpand={() => openFullscreen(projectIndex, 2)}
                  />
                </div>
              </div>
            </div>
          </article>
        )
      })}

      {/* Fullscreen Image Overlay */}
      {activeImage && (
        <div
          className="work-fullscreen"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt}
          onClick={closeFullscreen}
        >
          <button
            type="button"
            className="work-fullscreen-close"
            onClick={closeFullscreen}
            aria-label="Exit fullscreen image"
            autoFocus
          >
            ✕
          </button>

          {Boolean(activeImage.src) && !fullscreenError ? (
            <img
              className="work-fullscreen-img"
              src={activeImage.src}
              alt={activeImage.alt}
              onClick={(e) => e.stopPropagation()}
              onError={() => setFullscreenError(true)}
            />
          ) : (
            <div
              className={`work-fullscreen-placeholder work-fullscreen-placeholder--${activeImage.slot}`}
              onClick={(e) => e.stopPropagation()}
            >
              <ImagePlaceholderSurface item={activeImage} />
            </div>
          )}
        </div>
      )}
    </section>
  )
}
