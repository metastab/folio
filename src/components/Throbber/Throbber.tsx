import { useCallback, useEffect, useRef, useState } from 'react'
import './Throbber.css'

interface ThrobberProps {
  minDurationMs?: number
  autoDismissMs?: number
  soundEnabled?: boolean
  onSoundChange?: (enabled: boolean) => void
  onComplete?: (soundEnabled: boolean) => void
}

export default function Throbber({
  minDurationMs = 1000,
  autoDismissMs = 3500,
  soundEnabled,
  onSoundChange,
  onComplete,
}: ThrobberProps) {
  const [internalSound, setInternalSound] = useState(false)
  const isSoundOn = soundEnabled ?? internalSound

  const [isVisible, setIsVisible] = useState(true)
  const [isFading, setIsFading] = useState(false)
  const [isAssetsReady, setIsAssetsReady] = useState(false)
  const [interactionCount, setInteractionCount] = useState(0)

  const soundRef = useRef(isSoundOn)
  const onCompleteRef = useRef(onComplete)
  const hasExitedRef = useRef(false)
  const unmountTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    soundRef.current = isSoundOn
  }, [isSoundOn])

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    return () => {
      if (unmountTimerRef.current) clearTimeout(unmountTimerRef.current)
    }
  }, [])

  const beginExit = useCallback(() => {
    if (hasExitedRef.current) return
    hasExitedRef.current = true
    setIsFading(true)

    unmountTimerRef.current = setTimeout(() => {
      setIsVisible(false)
      onCompleteRef.current?.(soundRef.current)
    }, 600)
  }, [])

  // Preload critical visual assets and fonts while tracing logo animates
  useEffect(() => {
    const startTime = Date.now()
    const controller = new AbortController()
    let readyTimer: ReturnType<typeof setTimeout> | undefined

    const preloadImage = (src: string): Promise<void> =>
      new Promise((resolve) => {
        const img = new Image()
        img.src = src
        if (img.complete) {
          resolve()
        } else {
          img.onload = () => resolve()
          img.onerror = () => resolve()
        }
      })

    const fontsPromise =
      typeof document !== 'undefined' && 'fonts' in document
        ? document.fonts.ready
        : Promise.resolve()

    const imagesPromise = Promise.all([
      preloadImage('/metastab.svg'),
      preloadImage('/metastab_v2.svg'),
    ])

    const domReadyPromise = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') {
        resolve()
      } else {
        window.addEventListener('load', () => resolve(), { once: true })
      }
    })

    const safetyNetPromise = new Promise<void>((resolve) => {
      setTimeout(resolve, 4500)
    })

    Promise.race([
      Promise.all([fontsPromise, imagesPromise, domReadyPromise]),
      safetyNetPromise,
    ]).then(() => {
      if (controller.signal.aborted) return
      const elapsed = Date.now() - startTime
      const remainingMin = Math.max(0, minDurationMs - elapsed)

      readyTimer = setTimeout(() => {
        if (!controller.signal.aborted) {
          setIsAssetsReady(true)
        }
      }, remainingMin)
    })

    return () => {
      controller.abort()
      if (readyTimer) clearTimeout(readyTimer)
    }
  }, [minDurationMs])

  // Auto-enter with Sound Off (or chosen state) if the user does not click Enter
  useEffect(() => {
    if (!isAssetsReady || isFading || !isVisible) return

    const idleWaitMs =
      interactionCount > 0 ? 2200 : Math.max(1200, autoDismissMs - minDurationMs)

    const autoTimer = setTimeout(beginExit, idleWaitMs)
    return () => clearTimeout(autoTimer)
  }, [isAssetsReady, isFading, isVisible, interactionCount, autoDismissMs, minDurationMs, beginExit])

  const handleToggleSound = () => {
    const nextSound = !isSoundOn
    soundRef.current = nextSound
    if (soundEnabled === undefined) {
      setInternalSound(nextSound)
    }
    onSoundChange?.(nextSound)
    setInteractionCount((count) => count + 1)
  }

  if (!isVisible) return null

  // Closed architectural "M" loop: 10 precision line segments
  const iconPath =
    'M 16 66 L 16 18 L 40 42 L 64 18 L 64 66 L 52 66 L 52 36 L 40 48 L 28 36 L 28 66 Z'

  const autoBarDurationMs =
    interactionCount > 0 ? 2200 : Math.max(2400, autoDismissMs)

  return (
    <div
      className={`throbber-overlay ${isFading ? 'is-fading' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Metastab"
    >
      <span className="sr-only" aria-live="polite">
        Loading Metastab
      </span>

      <div className="throbber-content">
        <div className="throbber-icon-wrap">
          <svg
            className="throbber-svg"
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Base static outline track */}
            <path d={iconPath} className="throbber-track" pathLength={100} />

            {/* Traveling color segment tracing the outline */}
            <path d={iconPath} className="throbber-tracer" pathLength={100} />
          </svg>
        </div>

        {/* Minimal Sound Prompt directly below the M animating logo */}
        <div className="throbber-sound-controls">
          <button
            type="button"
            className={`throbber-sound-toggle ${isSoundOn ? 'is-on' : 'is-off'}`}
            onClick={handleToggleSound}
            aria-pressed={isSoundOn}
            aria-label={`Sound ${isSoundOn ? 'on' : 'off'}. Click to toggle sound.`}
          >
            <svg
              className="throbber-sound-svg"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Architectural speaker silhouette */}
              <path
                className="throbber-speaker-cone"
                d="M 4 9.5 L 7.5 9.5 L 12 5.5 L 12 18.5 L 7.5 14.5 L 4 14.5 Z"
              />

              {/* Muted cross lines (default off state) */}
              <g className="throbber-speaker-mute">
                <line x1="15.5" y1="10" x2="19.5" y2="14" />
                <line x1="19.5" y1="10" x2="15.5" y2="14" />
              </g>

              {/* Active sound wave arcs (visible when sound is on) */}
              <g className="throbber-speaker-waves">
                <path
                  className="throbber-wave throbber-wave--inner"
                  d="M 15.2 9.2 A 4.2 4.2 0 0 1 15.2 14.8"
                />
                <path
                  className="throbber-wave throbber-wave--outer"
                  d="M 18 6.8 A 7.4 7.4 0 0 1 18 17.2"
                />
              </g>
            </svg>

            <span className="throbber-sound-text">
              <span className="throbber-sound-prompt">Sound</span>
              <span className="throbber-sound-options">
                <span className={!isSoundOn ? 'is-selected' : ''}>Off</span>
                <span className="throbber-sound-sep">/</span>
                <span className={isSoundOn ? 'is-selected' : ''}>On</span>
              </span>
            </span>
          </button>

          <button
            type="button"
            className="throbber-enter-btn"
            onClick={beginExit}
          >
            <span className="throbber-enter-label">Enter</span>
            <span
              key={interactionCount}
              className="throbber-enter-progress"
              style={{ animationDuration: `${autoBarDurationMs}ms` }}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </div>
  )
}
