import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  STUDIO_STORIES,
  type StudioSketchKind,
  type StudioStoryItem,
} from './studioItems'
import './StudioSection.css'

gsap.registerPlugin(ScrollTrigger)

function renderAnimatedSketch(kind: StudioSketchKind) {
  switch (kind) {
    case 'hop':
      return (
        <svg
          className="studio-sketch-svg"
          viewBox="0 0 420 262"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <circle cx="210" cy="144" r="108" fill="var(--accent-primary)" fillOpacity="0.08" />
          <circle cx="210" cy="144" r="64" fill="var(--accent-primary)" fillOpacity="0.07" />

          {/* Minimal Terrain Ledges */}
          <g fill="var(--surface-card-elevated)" stroke="var(--accent-periwinkle)" strokeOpacity="0.28">
            <rect x="0" y="192" width="142" height="72" />
            <rect x="142" y="164" width="128" height="100" />
            <rect x="270" y="192" width="150" height="72" />
          </g>

          {/* Animated Motion Arc Trail */}
          <path
            d="M 78 176 Q 142 96, 206 148 T 334 176"
            fill="none"
            stroke="var(--accent-secondary)"
            strokeOpacity="0.5"
            strokeWidth="1.4"
            strokeDasharray="6 6"
            className="sketch-dash-flow"
          />

          {/* Bouncing Sprite Character */}
          <g className="sketch-hopper">
            <rect
              x="194"
              y="138"
              width="24"
              height="24"
              rx="3"
              fill="var(--accent-primary)"
            />
            <circle cx="202" cy="147" r="2" fill="var(--bg-primary)" />
            <circle cx="211" cy="147" r="2" fill="var(--bg-primary)" />
          </g>
        </svg>
      )

    case 'wave':
      return (
        <svg
          className="studio-sketch-svg"
          viewBox="0 0 300 400"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {/* Vertical Harmonic Ribbons */}
          <g fill="none" strokeWidth="1.4">
            <path
              d="M -20 148 Q 75 94, 150 148 T 320 148"
              stroke="var(--accent-periwinkle)"
              strokeOpacity="0.5"
              className="sketch-wave-a"
            />
            <path
              d="M -20 176 Q 75 232, 150 176 T 320 176"
              stroke="var(--accent-secondary)"
              strokeOpacity="0.78"
              className="sketch-wave-b"
            />
            <path
              d="M -20 204 Q 75 150, 150 204 T 320 204"
              stroke="var(--accent-primary)"
              strokeOpacity="0.92"
              className="sketch-wave-a"
            />
          </g>

          {/* Animated Equalizer Bars */}
          <g strokeLinecap="round" strokeWidth="3">
            <line x1="78" y1="274" x2="78" y2="314" stroke="var(--accent-periwinkle)" className="sketch-bar-1" />
            <line x1="108" y1="258" x2="108" y2="330" stroke="var(--accent-secondary)" className="sketch-bar-2" />
            <line x1="138" y1="248" x2="138" y2="340" stroke="var(--accent-primary)" className="sketch-bar-3" />
            <line x1="168" y1="264" x2="168" y2="324" stroke="var(--accent-secondary)" className="sketch-bar-1" />
            <line x1="198" y1="252" x2="198" y2="336" stroke="var(--accent-primary)" className="sketch-bar-2" />
            <line x1="228" y1="272" x2="228" y2="316" stroke="var(--accent-periwinkle)" className="sketch-bar-3" />
          </g>
        </svg>
      )

    case 'flock':
      return (
        <svg
          className="studio-sketch-svg"
          viewBox="0 0 320 320"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <circle
            cx="160"
            cy="160"
            r="96"
            fill="none"
            stroke="var(--border-subtle)"
            strokeDasharray="4 6"
          />
          <circle cx="160" cy="160" r="6" fill="var(--accent-primary)" />
          <circle
            cx="160"
            cy="160"
            r="26"
            fill="none"
            stroke="var(--accent-primary)"
            strokeOpacity="0.32"
            className="sketch-ring-breathe"
          />

          <g className="sketch-flock-cw">
            <polygon points="244,154 258,160 246,168" fill="var(--accent-primary)" />
            <polygon points="154,66 168,72 156,80" fill="var(--accent-secondary)" />
            <polygon points="82,216 95,212 91,226" fill="var(--accent-periwinkle)" />
          </g>

          <g className="sketch-flock-ccw">
            <polygon points="210,218 223,222 213,231" fill="var(--accent-secondary)" />
            <polygon points="104,106 117,104 111,117" fill="var(--accent-primary)" />
            <polygon points="172,248 184,244 180,257" fill="var(--accent-periwinkle)" />
          </g>
        </svg>
      )

    case 'horizon':
      return (
        <svg
          className="studio-sketch-svg"
          viewBox="0 0 400 300"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <circle cx="200" cy="146" r="118" fill="var(--accent-secondary)" fillOpacity="0.1" className="sketch-ring-breathe" />
          <circle cx="200" cy="146" r="68" fill="var(--accent-primary)" fillOpacity="0.12" className="sketch-ring-breathe" />
          <g fill="none">
            <circle cx="200" cy="146" r="34" stroke="var(--accent-primary)" strokeWidth="1.4" />
            <circle cx="200" cy="146" r="58" stroke="var(--accent-secondary)" strokeOpacity="0.6" strokeWidth="1.1" />
            <circle cx="200" cy="146" r="84" stroke="var(--accent-periwinkle)" strokeOpacity="0.38" strokeWidth="0.9" />
            <circle cx="200" cy="146" r="114" stroke="var(--border-subtle)" strokeWidth="0.85" />
          </g>
          <line x1="36" y1="192" x2="364" y2="192" stroke="var(--accent-periwinkle)" strokeOpacity="0.4" />
          <line x1="72" y1="214" x2="328" y2="214" stroke="var(--border-subtle)" />
          <line x1="112" y1="236" x2="288" y2="236" stroke="var(--border-subtle)" />
        </svg>
      )

    case 'stream':
      return (
        <svg
          className="studio-sketch-svg"
          viewBox="0 0 280 350"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g stroke="var(--border-subtle)" strokeWidth="0.9">
            <line x1="72" y1="0" x2="72" y2="350" />
            <line x1="116" y1="0" x2="116" y2="350" />
            <line x1="160" y1="0" x2="160" y2="350" />
            <line x1="204" y1="0" x2="204" y2="350" />
          </g>
          <g strokeWidth="2.4" strokeLinecap="round">
            <line x1="72" y1="40" x2="72" y2="110" stroke="var(--accent-periwinkle)" className="sketch-drop-a" />
            <line x1="116" y1="140" x2="116" y2="220" stroke="var(--accent-primary)" className="sketch-drop-b" />
            <line x1="160" y1="80" x2="160" y2="165" stroke="var(--accent-secondary)" className="sketch-drop-c" />
            <line x1="204" y1="175" x2="204" y2="255" stroke="var(--accent-primary)" className="sketch-drop-a" />
          </g>
        </svg>
      )

    case 'sparks':
      return (
        <svg
          className="studio-sketch-svg"
          viewBox="0 0 420 262"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g fill="none" stroke="var(--border-subtle)" strokeWidth="1.2">
            <path d="M 48 131 C 120 131, 130 68, 210 68 C 290 68, 300 131, 372 131" />
            <path d="M 48 131 C 120 131, 130 194, 210 194 C 290 194, 300 131, 372 131" />
          </g>
          <g fill="none" strokeWidth="1.8" strokeLinecap="round">
            <path
              d="M 48 131 C 120 131, 130 68, 210 68 C 290 68, 300 131, 372 131"
              stroke="var(--accent-primary)"
              pathLength={100}
              className="sketch-spark-a"
            />
            <path
              d="M 48 131 C 120 131, 130 194, 210 194 C 290 194, 300 131, 372 131"
              stroke="var(--accent-secondary)"
              pathLength={100}
              className="sketch-spark-b"
            />
          </g>
          <circle cx="48" cy="131" r="5" fill="var(--accent-periwinkle)" />
          <circle cx="210" cy="68" r="5" fill="var(--accent-primary)" />
          <circle cx="210" cy="194" r="5" fill="var(--accent-secondary)" />
          <circle cx="372" cy="131" r="5" fill="var(--accent-primary)" />
        </svg>
      )
  }
}

interface StudioVisualMediaProps {
  item: StudioStoryItem
  isClone?: boolean
}

function StudioVisualMedia({ item, isClone = false }: StudioVisualMediaProps) {
  const [hasError, setHasError] = useState(false)
  const hasRealSrc = Boolean(item.src) && !hasError

  if (!hasRealSrc) {
    return renderAnimatedSketch(item.sketch)
  }

  if (item.mediaType === 'video') {
    return (
      <video
        className="studio-story-media"
        src={item.src}
        poster={item.poster || undefined}
        autoPlay
        muted
        loop
        playsInline
        aria-label={isClone ? undefined : item.alt}
        onError={() => setHasError(true)}
      />
    )
  }

  return (
    <img
      className="studio-story-media"
      src={item.src}
      alt={isClone ? '' : item.alt}
      loading="lazy"
      draggable={false}
      onError={() => setHasError(true)}
    />
  )
}

export default function StudioSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const viewportRef = useRef<HTMLDivElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const reelTweenRef = useRef<gsap.core.Tween | null>(null)

  const isHoveredRef = useRef(false)
  const isPointerDownRef = useRef(false)
  const hasDraggedRef = useRef(false)
  const dragStartXRef = useRef(0)
  const dragLastXRef = useRef(0)
  const suppressClickRef = useRef(false)
  const suppressTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const dragCleanupRef = useRef<(() => void) | null>(null)

  const [isDragging, setIsDragging] = useState(false)
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)
  const [fullscreenError, setFullscreenError] = useState(false)

  const isExpandedRef = useRef(false)
  useEffect(() => {
    isExpandedRef.current = expandedIndex !== null
  }, [expandedIndex])

  useEffect(() => {
    return () => {
      dragCleanupRef.current?.()
      if (suppressTimerRef.current) clearTimeout(suppressTimerRef.current)
    }
  }, [])

  const storyCount = STUDIO_STORIES.length
  const activeStory =
    expandedIndex !== null ? STUDIO_STORIES[expandedIndex] ?? null : null

  const pauseDrift = () => {
    if (!reelTweenRef.current) return
    gsap.to(reelTweenRef.current, {
      timeScale: 0,
      duration: 0.45,
      ease: 'power2.out',
      overwrite: true,
    })
  }

  const resumeDrift = () => {
    if (!reelTweenRef.current || isExpandedRef.current) return
    gsap.to(reelTweenRef.current, {
      timeScale: 1,
      duration: 0.55,
      ease: 'power2.inOut',
      overwrite: true,
    })
  }

  const handleViewportMouseEnter = () => {
    isHoveredRef.current = true
    pauseDrift()
  }

  const handleViewportMouseLeave = () => {
    isHoveredRef.current = false
    if (!isPointerDownRef.current) {
      resumeDrift()
    }
  }

  const handleViewportPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    if (isExpandedRef.current) return

    dragCleanupRef.current?.()

    isHoveredRef.current = true
    isPointerDownRef.current = true
    hasDraggedRef.current = false
    dragStartXRef.current = e.clientX
    dragLastXRef.current = e.clientX

    pauseDrift()

    const handlePointerMove = (moveEvent: PointerEvent) => {
      if (!isPointerDownRef.current) return

      const totalDeltaX = moveEvent.clientX - dragStartXRef.current
      if (!hasDraggedRef.current && Math.abs(totalDeltaX) > 4) {
        hasDraggedRef.current = true
        setIsDragging(true)
      }

      if (!hasDraggedRef.current) return

      const dx = moveEvent.clientX - dragLastXRef.current
      dragLastXRef.current = moveEvent.clientX
      if (dx === 0) return

      const tween = reelTweenRef.current
      const track = trackRef.current
      const viewport = viewportRef.current

      if (tween && track) {
        const halfWidth = track.offsetWidth / 2
        if (halfWidth > 0) {
          gsap.killTweensOf(tween)
          tween.timeScale(0)
          const nextProgress = gsap.utils.wrap(0, 1, tween.progress() - dx / halfWidth)
          tween.progress(nextProgress)
        }
      } else if (viewport) {
        viewport.scrollLeft -= dx
      }
    }

    const endDrag = () => {
      dragCleanupRef.current?.()
      dragCleanupRef.current = null
      isPointerDownRef.current = false
      setIsDragging(false)

      if (hasDraggedRef.current) {
        suppressClickRef.current = true
        if (suppressTimerRef.current) clearTimeout(suppressTimerRef.current)
        suppressTimerRef.current = setTimeout(() => {
          suppressClickRef.current = false
        }, 80)
      }

      if (!isHoveredRef.current) {
        resumeDrift()
      }
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', endDrag)
    window.addEventListener('pointercancel', endDrag)

    dragCleanupRef.current = () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', endDrag)
      window.removeEventListener('pointercancel', endDrag)
    }
  }

  const openFullscreen = (index: number) => {
    setFullscreenError(false)
    setExpandedIndex(index)
    pauseDrift()
  }

  const closeFullscreen = () => {
    setExpandedIndex(null)
    if (reelTweenRef.current) {
      gsap.to(reelTweenRef.current, {
        timeScale: 1,
        duration: 0.55,
        ease: 'power2.inOut',
        overwrite: true,
      })
    }
  }

  useEffect(() => {
    if (expandedIndex === null) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpandedIndex(null)
        if (reelTweenRef.current) {
          gsap.to(reelTweenRef.current, {
            timeScale: 1,
            duration: 0.55,
            ease: 'power2.inOut',
            overwrite: true,
          })
        }
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const delta = e.key === 'ArrowRight' ? 1 : -1
        setFullscreenError(false)
        setExpandedIndex((prev) =>
          prev === null ? null : (prev + delta + storyCount) % storyCount
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [expandedIndex, storyCount])

  useLayoutEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll('.studio-reveal'),
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        }
      )

      if (track) {
        reelTweenRef.current = gsap.to(track, {
          xPercent: -50,
          duration: 48,
          ease: 'none',
          repeat: -1,
        })
      }
    }, section)

    return () => {
      reelTweenRef.current = null
      ctx.revert()
    }
  }, [])

  const renderReelSet = (isClone: boolean) =>
    STUDIO_STORIES.map((item, idx) => (
      <figure
        key={isClone ? `${item.id}-clone` : item.id}
        className={`studio-story studio-story--${item.shape}`}
        style={{ marginTop: `${item.offsetY}px` }}
        aria-hidden={isClone || undefined}
      >
        <button
          type="button"
          className="studio-story-frame"
          onClick={() => openFullscreen(idx)}
          tabIndex={isClone ? -1 : undefined}
          aria-label={isClone ? undefined : `View ${item.title} (${item.tool}) fullscreen`}
        >
          <StudioVisualMedia item={item} isClone={isClone} />
        </button>

        <figcaption className="studio-story-caption">
          <span className="studio-story-name">
            <span className={`studio-story-dot studio-story-dot--${item.kind}`} aria-hidden="true" />
            <span>{item.title}</span>
          </span>
          <span className="studio-story-tool">{item.tool}</span>
        </figcaption>
      </figure>
    ))

  return (
    <section
      id="studio"
      ref={sectionRef}
      className="studio-section"
      aria-labelledby="studio-heading"
    >
      <header className="studio-title-wrap studio-reveal">
        <h2 id="studio-heading" className="studio-title">
          experiments.
        </h2>
      </header>

      {/* Fluid Horizontal Storytelling Reel */}
      <div
        ref={viewportRef}
        className={`studio-reel-viewport studio-reveal ${isDragging ? 'is-dragging' : ''}`}
        onMouseEnter={handleViewportMouseEnter}
        onMouseLeave={handleViewportMouseLeave}
        onPointerDown={handleViewportPointerDown}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          if (suppressClickRef.current) {
            e.preventDefault()
            e.stopPropagation()
            suppressClickRef.current = false
          }
        }}
      >
        <div ref={trackRef} className="studio-reel-track">
          <div className="studio-reel-set">{renderReelSet(false)}</div>
          <div className="studio-reel-set" aria-hidden="true">
            {renderReelSet(true)}
          </div>
        </div>
      </div>

      {/* Fullscreen View */}
      {activeStory && (
        <div
          className="studio-fullscreen"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeStory.title} — ${activeStory.tool}`}
          onClick={closeFullscreen}
        >
          <button
            type="button"
            className="studio-fullscreen-close"
            onClick={closeFullscreen}
            aria-label="Close fullscreen view"
            autoFocus
          >
            ✕
          </button>

          <div
            className="studio-fullscreen-stage"
            onClick={(e) => e.stopPropagation()}
          >
            {Boolean(activeStory.src) && !fullscreenError ? (
              activeStory.mediaType === 'video' ? (
                <video
                  className="studio-fullscreen-media"
                  src={activeStory.src}
                  poster={activeStory.poster || undefined}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  onError={() => setFullscreenError(true)}
                />
              ) : (
                <img
                  className="studio-fullscreen-media"
                  src={activeStory.src}
                  alt={activeStory.alt}
                  onError={() => setFullscreenError(true)}
                />
              )
            ) : (
              renderAnimatedSketch(activeStory.sketch)
            )}
          </div>

          <div
            className="studio-fullscreen-meta"
            onClick={(e) => e.stopPropagation()}
          >
            <span className={`studio-story-dot studio-story-dot--${activeStory.kind}`} aria-hidden="true" />
            <span className="studio-fullscreen-title">{activeStory.title}</span>
            <span className="studio-fullscreen-sep" aria-hidden="true">·</span>
            <span className="studio-fullscreen-tool">{activeStory.tool}</span>
          </div>
        </div>
      )}
    </section>
  )
}
