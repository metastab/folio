import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, MouseEvent } from 'react'
import type { TrackItem } from '../../audio/tracks'
import './MiniMusicPlayer.css'

interface MiniMusicPlayerProps {
  track: TrackItem
  tracks: readonly TrackItem[]
  isPlaying: boolean
  currentTime: number
  duration: number
  onTogglePlay: () => void
  onPrev: () => void
  onNext: () => void
  onSeek: (ratio: number) => void
  onSelectTrack: (index: number) => void
  className?: string
  variant?: 'hero' | 'popover'
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00'
  const minutes = Math.floor(sec / 60)
  const seconds = Math.floor(sec % 60)
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`
}

export default function MiniMusicPlayer({
  track,
  tracks,
  isPlaying,
  currentTime,
  duration,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
  onSelectTrack,
  className = '',
  variant = 'hero',
}: MiniMusicPlayerProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuWrapRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!menuOpen) return

    const handleOutside = (e: globalThis.PointerEvent) => {
      if (menuWrapRef.current && !menuWrapRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }

    const handleKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', handleOutside)
    window.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('pointerdown', handleOutside)
      window.removeEventListener('keydown', handleKey)
    }
  }, [menuOpen])

  const progressPercent =
    duration > 0 ? Math.max(0, Math.min(100, (currentTime / duration) * 100)) : 0

  const handleScrubClick = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    if (rect.width <= 0) return
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    onSeek(ratio)
  }

  const handleScrubKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (duration <= 0) return
    const currentRatio = currentTime / duration
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      onSeek(Math.min(1, currentRatio + 0.05))
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      onSeek(Math.max(0, currentRatio - 0.05))
    }
  }

  return (
    <div
      className={`mini-player-shell ${variant === 'popover' ? 'mini-player-shell--popover' : ''} ${isPlaying ? 'is-playing' : ''} ${className}`}
      role="region"
      aria-label="Music player"
    >
      {/* Main Tactile Comic (Dark) / Pop Sticker (Light) Card */}
      <div className="mini-player-card">
        {/* Top Row: Artwork Sticker + Track Title/Artist + 3-Dot Track Menu */}
        <div className="mini-player-top">
          <button
            type="button"
            className="mini-art-btn"
            onClick={onTogglePlay}
            aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
            title="Click to Play / Pause"
          >
            <img
              src={track.artworkSrc}
              alt={`${track.title} artwork`}
              className="mini-art-img"
              draggable={false}
            />
          </button>

          <div className="mini-player-meta">
            <div className="mini-title-row">
              <span className="mini-track-title">{track.title}</span>
              <div className="mini-eq-bars" aria-hidden="true">
                <span className="mini-eq-bar" />
                <span className="mini-eq-bar" />
                <span className="mini-eq-bar" />
                <span className="mini-eq-bar" />
              </div>
            </div>
            <span className="mini-artist-name">{track.artist}</span>
          </div>

          <div className="mini-menu-wrap" ref={menuWrapRef}>
            <button
              type="button"
              className="mini-tactile-btn mini-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Track list"
              aria-expanded={menuOpen}
              title="Tracks"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <circle cx="5" cy="12" r="2.2" />
                <circle cx="12" cy="12" r="2.2" />
                <circle cx="19" cy="12" r="2.2" />
              </svg>
            </button>

            {menuOpen && (
              <div className="mini-menu-popover" role="listbox" aria-label="Select track">
                {tracks.map((item, idx) => {
                  const isCurrent = item.id === track.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isCurrent}
                      className={`mini-menu-item ${isCurrent ? 'is-active' : ''}`}
                      onClick={() => {
                        onSelectTrack(idx)
                        setMenuOpen(false)
                      }}
                    >
                      <span className="mini-menu-item-title">{item.title}</span>
                      <span className="mini-menu-item-index">{item.index}</span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* Interactive Scrubber & Divider */}
        <div className="mini-progress-section">
          <div
            className="mini-progress-hitarea"
            onClick={handleScrubClick}
            onKeyDown={handleScrubKeyDown}
            role="slider"
            tabIndex={0}
            aria-label="Track progress"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration || 0)}
            aria-valuenow={Math.round(currentTime || 0)}
            title="Click to seek"
          >
            <div className="mini-divider-line">
              <div
                className="mini-progress-fill"
                style={{ width: `${progressPercent}%` }}
              >
                <span className="mini-progress-thumb" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="mini-time-row" aria-hidden="true">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Bottom Row: Tactile Transport Controls */}
        <div className="mini-controls-row">
          <button
            type="button"
            className="mini-tactile-btn mini-skip-btn"
            onClick={onPrev}
            aria-label="Previous song"
            title="Previous"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="5" y="6" width="2.8" height="12" rx="1.4" />
              <path d="M18.5 6.8c0-.9-1-1.4-1.8-.9l-7.5 5.2c-.6.4-.6 1.4 0 1.8l7.5 5.2c.8.5 1.8 0 1.8-.9V6.8z" />
            </svg>
          </button>

          <button
            type="button"
            className="mini-tactile-btn mini-play-btn"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause song' : 'Play song'}
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6.5" y="5.5" width="4" height="13" rx="2" />
                <rect x="13.5" y="5.5" width="4" height="13" rx="2" />
              </svg>
            ) : (
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="mini-play-glyph"
                aria-hidden="true"
              >
                <path d="M8 5.8c0-1 1.1-1.6 2-1l9.2 6.2c.8.5.8 1.5 0 2L10 19.2c-.9.6-2 0-2-1V5.8z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="mini-tactile-btn mini-skip-btn"
            onClick={onNext}
            aria-label="Next song"
            title="Next"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="16.2" y="6" width="2.8" height="12" rx="1.4" />
              <path d="M5.5 6.8c0-.9 1-1.4 1.8-.9l7.5 5.2c.6.4.6 1.4 0 1.8l-7.5 5.2c-.8.5-1.8 0-1.8-.9V6.8z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
