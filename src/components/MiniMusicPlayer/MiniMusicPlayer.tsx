import type { TrackItem } from '../../audio/tracks'
import './MiniMusicPlayer.css'

interface MiniMusicPlayerProps {
  track: TrackItem
  isPlaying: boolean
  onTogglePlay: () => void
  onPrev: () => void
  onNext: () => void
  className?: string
  variant?: 'hero' | 'popover'
}

export default function MiniMusicPlayer({
  track,
  isPlaying,
  onTogglePlay,
  onPrev,
  onNext,
  className = '',
  variant = 'hero',
}: MiniMusicPlayerProps) {
  return (
    <div
      className={`mini-player ${variant === 'popover' ? 'mini-player--popover' : ''} ${isPlaying ? 'is-playing' : ''} ${className}`}
      role="region"
      aria-label="Music player"
    >
      {/* Top Row: Album Artwork + Track Title + Artist */}
      <div className="mini-player-top">
        <div className="mini-player-artwork">
          <img
            src={track.artworkSrc}
            alt={`${track.title} artwork`}
            className="mini-artwork-img"
            draggable={false}
          />
        </div>

        <div className="mini-player-meta">
          <span className="mini-player-title">{track.title}</span>
          <span className="mini-player-artist">{track.artist}</span>
        </div>

        <div className="mini-player-eq" aria-hidden="true">
          <span className="mini-eq-bar mini-eq-bar--1" />
          <span className="mini-eq-bar mini-eq-bar--2" />
          <span className="mini-eq-bar mini-eq-bar--3" />
        </div>
      </div>

      {/* Bottom Row: Previous, Play/Pause, Next */}
      <div className="mini-player-controls">
        <button
          type="button"
          className="mini-control-btn"
          onClick={onPrev}
          aria-label="Previous song"
          title="Previous"
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <line x1="4.5" y1="5" x2="4.5" y2="15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            <polygon points="15,5 7.5,10 15,15" fill="currentColor" />
          </svg>
        </button>

        <button
          type="button"
          className="mini-control-btn mini-control-btn--play"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause song' : 'Play song'}
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <rect x="5.5" y="4.5" width="2.8" height="11" rx="0.8" fill="currentColor" />
              <rect x="11.7" y="4.5" width="2.8" height="11" rx="0.8" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <polygon points="6.5,4.5 15.5,10 6.5,15.5" fill="currentColor" />
            </svg>
          )}
        </button>

        <button
          type="button"
          className="mini-control-btn"
          onClick={onNext}
          aria-label="Next song"
          title="Next"
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <polygon points="5,5 12.5,10 5,15" fill="currentColor" />
            <line x1="15.5" y1="5" x2="15.5" y2="15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}
