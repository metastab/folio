import { useState } from 'react'
import './VinylPlayer.css'

interface VinylPlayerProps {
  className?: string
  isPlaying?: boolean
  onTogglePlay?: () => void
  artworkSrc?: string
  trackTitle?: string
}

export default function VinylPlayer({
  className = '',
  isPlaying: controlledIsPlaying,
  onTogglePlay,
  artworkSrc,
  trackTitle,
}: VinylPlayerProps) {
  const [internalPlaying, setInternalPlaying] = useState(false)
  const isPlaying = controlledIsPlaying ?? internalPlaying

  const togglePlay = () => {
    if (onTogglePlay) {
      onTogglePlay()
      return
    }
    setInternalPlaying((prev) => !prev)
  }

  return (
    <div
      className={`vinyl-player-root ${!isPlaying ? 'is-paused' : ''} ${className}`}
      onClick={togglePlay}
      role="button"
      tabIndex={0}
      aria-label={isPlaying ? 'Pause music' : 'Play music'}
      title={isPlaying ? 'Click to pause' : 'Click to play'}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault()
          togglePlay()
        }
      }}
    >
      <svg
        className="vinyl-player-svg"
        viewBox="2 0 260 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="vinyl-center-clip">
            <circle cx="130" cy="130" r="32" />
          </clipPath>
        </defs>

        {/* Stationary Platter Base Shadow & Ink Ring */}
        <circle cx="134" cy="134" r="102" className="vinyl-bed-shadow" />
        <circle cx="130" cy="130" r="102" className="vinyl-bed" />
        <circle cx="130" cy="130" r="97" className="vinyl-bed-dash" />

        {/* Continuously Spinning Cartoon Vinyl Disc */}
        <g className="vinyl-rotor">
          {/* Outer Vinyl Body */}
          <circle cx="130" cy="130" r="93" className="vinyl-disc-body" />

          {/* Cel-Shaded Cartoon Shine Wedges */}
          <path d="M130 130 L68 60 A92 92 0 0 1 130 38 Z" className="vinyl-shine-light" />
          <path d="M130 130 L192 200 A92 92 0 0 1 130 222 Z" className="vinyl-shine-light" />
          <path d="M130 130 L176 50 A92 92 0 0 1 198 68 Z" className="vinyl-shine-accent" />

          {/* Illustrated Vinyl Grooves */}
          <circle cx="130" cy="130" r="82" className="vinyl-groove vinyl-groove--major" />
          <circle cx="130" cy="130" r="71" className="vinyl-groove vinyl-groove--minor" />
          <circle cx="130" cy="130" r="60" className="vinyl-groove vinyl-groove--major" />
          <circle cx="130" cy="130" r="49" className="vinyl-groove vinyl-groove--minor" />

          {/* Comic Rim Highlight Arcs */}
          <path d="M56 96 A80 80 0 0 1 98 56" className="vinyl-arc vinyl-arc--primary" />
          <path d="M204 164 A80 80 0 0 1 162 204" className="vinyl-arc vinyl-arc--secondary" />

          {/* Dynamic Center Track Artwork Label */}
          <circle cx="130" cy="130" r="33" className="vinyl-label-bg" />
          {artworkSrc ? (
            <image
              href={artworkSrc}
              x="97"
              y="97"
              width="66"
              height="66"
              preserveAspectRatio="xMidYMid slice"
              clipPath="url(#vinyl-center-clip)"
              aria-label={trackTitle ? `${trackTitle} vinyl label` : undefined}
            />
          ) : (
            <circle cx="130" cy="130" r="20" className="vinyl-label-fallback" />
          )}
          <circle cx="130" cy="130" r="33" className="vinyl-label-ring" />

          {/* Center Spindle Hole */}
          <circle cx="130" cy="130" r="6.8" className="vinyl-spindle" />
        </g>

        {/* Interactive Cartoon Tonearm Handle (Swings away & disappears on pause) */}
        <g className="tonearm-assembly">
          {/* Pivot Base Housing */}
          <circle cx="222" cy="46" r="20" className="vinyl-arm-base" />
          <circle cx="222" cy="46" r="11" className="vinyl-arm-pivot-ring" />
          <circle cx="222" cy="46" r="3.5" className="vinyl-arm-pivot-pin" />

          {/* Counterweight */}
          <rect x="213" y="16" width="18" height="14" rx="5" className="vinyl-arm-weight" />

          {/* Tonearm Tube (Comic ink outline + light tube) */}
          <path d="M222 46 L216 126 L186 164" className="vinyl-arm-outline" />
          <path d="M222 46 L216 126 L186 164" className="vinyl-arm-tube" />

          {/* Cartoon Headshell / Needle Cartridge */}
          <g transform="translate(186, 164) rotate(38)">
            <rect x="-8" y="-4" width="16" height="22" rx="4" className="vinyl-cartridge" />
            <circle cx="0" cy="13" r="2.2" className="vinyl-stylus" />
          </g>
        </g>
      </svg>
    </div>
  )
}
