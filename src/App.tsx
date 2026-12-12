import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { FocusEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar/Navbar'
import SocialLinks from './components/SocialLinks/SocialLinks'
import VinylPlayer from './components/VinylPlayer/VinylPlayer'
import MiniMusicPlayer from './components/MiniMusicPlayer/MiniMusicPlayer'
import Throbber from './components/Throbber/Throbber'
import AboutSection from './components/AboutSection/AboutSection'
import WorkSection from './components/WorkSection/WorkSection'
import StudioSection from './components/StudioSection/StudioSection'
import { PORTFOLIO_TRACKS } from './audio/tracks'
import { useMiniAudio } from './audio/useMiniAudio'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

interface DockMetrics {
  fromX: number
  fromY: number
  toX: number
  toY: number
  toScale: number
  miniFromX: number
  miniFromY: number
  miniToX: number
  miniToY: number
  miniToScale: number
}

const RAIL_SECTIONS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'METASTAB' },
  { id: 'works', label: 'WORKS' },
  { id: 'studio', label: 'STUDIO' },
] as const

export default function App() {
  const heroPageRef = useRef<HTMLElement | null>(null)
  const heroSlotRef = useRef<HTMLDivElement | null>(null)
  const miniSlotRef = useRef<HTMLDivElement | null>(null)
  const dockStageRef = useRef<HTMLDivElement | null>(null)
  const miniStageRef = useRef<HTMLDivElement | null>(null)
  const miniHoverRef = useRef<HTMLDivElement | null>(null)
  const railIndicatorRef = useRef<HTMLElement | null>(null)

  const [activeSectionIndex, setActiveSectionIndex] = useState(0)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [trackIndex, setTrackIndex] = useState(0)
  const [isDocked, setIsDocked] = useState(false)
  const [isDockHovered, setIsDockHovered] = useState(false)

  const isDockedRef = useRef(false)
  const hoverCloseTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const metricsRef = useRef<DockMetrics>({
    fromX: 0,
    fromY: 0,
    toX: 0,
    toY: 0,
    toScale: 1,
    miniFromX: 0,
    miniFromY: 0,
    miniToX: 0,
    miniToY: 0,
    miniToScale: 0.18,
  })
  const refreshRafRef = useRef(0)

  const activeTrack = PORTFOLIO_TRACKS[trackIndex] ?? PORTFOLIO_TRACKS[0]

  const handleTogglePlay = () => {
    setSoundEnabled((prev) => !prev)
  }

  const handlePrevTrack = () => {
    setTrackIndex((prev) => (prev - 1 + PORTFOLIO_TRACKS.length) % PORTFOLIO_TRACKS.length)
  }

  const handleNextTrack = () => {
    setTrackIndex((prev) => (prev + 1) % PORTFOLIO_TRACKS.length)
  }

  useMiniAudio(activeTrack, soundEnabled, handleNextTrack)

  const openDockHover = () => {
    if (!isDockedRef.current) return
    if (hoverCloseTimerRef.current) {
      clearTimeout(hoverCloseTimerRef.current)
      hoverCloseTimerRef.current = undefined
    }
    setIsDockHovered(true)
  }

  const scheduleCloseDockHover = () => {
    if (hoverCloseTimerRef.current) {
      clearTimeout(hoverCloseTimerRef.current)
    }
    hoverCloseTimerRef.current = setTimeout(() => {
      setIsDockHovered(false)
    }, 160)
  }

  const handleDockHoverBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      scheduleCloseDockHover()
    }
  }

  useEffect(() => {
    return () => {
      if (hoverCloseTimerRef.current) clearTimeout(hoverCloseTimerRef.current)
    }
  }, [])

  useLayoutEffect(() => {
    const heroPage = heroPageRef.current
    const heroSlot = heroSlotRef.current
    const miniSlot = miniSlotRef.current
    const dockStage = dockStageRef.current
    const miniStage = miniStageRef.current
    if (!heroPage || !heroSlot || !dockStage) return

    const computeDockMetrics = (): DockMetrics => {
      const slotRect = heroSlot.getBoundingClientRect()
      const slotW = Math.max(1, slotRect.width)
      const slotH = Math.max(1, slotRect.height)

      // Match fixed stage container size to Hero slot once outside scroll scrub
      dockStage.style.width = `${slotW}px`
      dockStage.style.height = `${slotH}px`

      // Hero slot rest center at scrollY = 0
      const heroCenterX = slotRect.left + window.scrollX + slotW / 2
      const heroCenterY = slotRect.top + window.scrollY + slotH / 2
      const fromX = heroCenterX - slotW / 2
      const fromY = heroCenterY - slotH / 2

      const vw = document.documentElement.clientWidth || window.innerWidth
      const vh = document.documentElement.clientHeight || window.innerHeight
      const isMobile = vw <= 768

      // Align docked vinyl center X with the vertical social links axis on the right rail
      const rail = document.querySelector('.social-rail')
      let railCenterX = vw - (isMobile ? 24 : 76)
      let railBottom = isMobile ? 260 : 280

      if (rail) {
        const railRect = rail.getBoundingClientRect()
        railCenterX = railRect.left + railRect.width / 2
        railBottom = railRect.bottom
      }

      // Inside VinylPlayer (viewBox 480x480), platter diameter is 360px (75% of box),
      // with disk center at x=210/480 (0.4375) and tonearm extending +0.46875*box to the right.
      const targetDiskDia = isMobile
        ? 48
        : Math.min(62, Math.max(52, vw * 0.04))
      const targetBoxSize = targetDiskDia / 0.75
      const toScale = targetBoxSize / slotW

      // Ensure 100% of minimized turntable stays completely visible inside viewport
      const rightOverhang = targetBoxSize * 0.46875
      const safeEdgePad = isMobile ? 14 : 18
      const maxAllowedCenterX = vw - safeEdgePad - rightOverhang
      const dockDiskCenterX = Math.min(railCenterX, maxAllowedCenterX)

      // Dock cleanly near bottom of viewport (32px–48px margin on desktop) strictly below social icons
      const bottomPad = isMobile ? 22 : Math.min(48, Math.max(32, vh * 0.044))
      const diskRadius = targetDiskDia / 2
      const idealDiskCenterY = vh - bottomPad - diskRadius
      const minBelowRailY = railBottom + diskRadius + (isMobile ? 16 : 24)
      const dockDiskCenterY = Math.min(
        vh - 14 - diskRadius,
        Math.max(minBelowRailY, idealDiskCenterY)
      )

      // Offset SVG box center so the spinning disk center aligns with dockDiskCenterX
      const dockBoxCenterX = dockDiskCenterX + targetBoxSize * 0.0625
      const dockBoxCenterY = dockDiskCenterY

      const toX = dockBoxCenterX - slotW / 2
      const toY = dockBoxCenterY - slotH / 2

      // Position active section rail indicator halfway between .social-rail and minimized VinylPlayer
      const indicatorEl = railIndicatorRef.current
      if (indicatorEl) {
        const vinylTop = dockDiskCenterY - diskRadius
        const railGap = vinylTop - railBottom
        const indicatorY = railBottom + railGap / 2
        indicatorEl.style.setProperty('--rail-indicator-x', `${dockDiskCenterX}px`)
        indicatorEl.style.setProperty('--rail-indicator-y', `${indicatorY}px`)
        indicatorEl.dataset.hidden = railGap < 165 ? 'true' : 'false'
      }

      // Position Hero MiniMusicPlayer at bottom-right directly centered beneath the vinyl platter spindle
      let miniFromX = fromX
      let miniFromY = fromY + slotH + 16
      let miniToX = dockDiskCenterX - 160
      let miniToY = dockDiskCenterY - 50
      let miniToScale = 0.16

      if (miniSlot && miniStage) {
        const isDesktop = vw > 960
        let miniW = 320
        let miniH = 117

        if (isDesktop) {
          const heroRect = heroPage.getBoundingClientRect()
          const heroLeft = heroRect.left + window.scrollX
          const heroTop = heroRect.top + window.scrollY
          const heroBottom = heroRect.bottom + window.scrollY

          // Platter diameter is 75% of VinylPlayer box (cx=210/480 = 0.4375)
          const platterDia = slotW * 0.75
          const platterCenterX = slotRect.left + window.scrollX + slotW * 0.4375
          const platterBottomY = heroCenterY + slotH * 0.375

          miniW = Math.round(Math.min(360, Math.max(296, platterDia)))
          miniH = 117

          const railLeftEdge = rail ? rail.getBoundingClientRect().left : vw - 88
          const maxRightEdge = railLeftEdge - 24
          miniFromX = Math.min(platterCenterX - miniW / 2, maxRightEdge - miniW)

          const bottomMargin = Math.min(44, Math.max(22, vh * 0.036))
          miniFromY = Math.max(platterBottomY + 24, heroBottom - bottomMargin - miniH)

          miniSlot.style.position = 'absolute'
          miniSlot.style.width = `${miniW}px`
          miniSlot.style.height = `${miniH}px`
          miniSlot.style.left = `${miniFromX - heroLeft}px`
          miniSlot.style.top = `${miniFromY - heroTop}px`
        } else {
          miniSlot.style.position = ''
          miniSlot.style.width = ''
          miniSlot.style.height = ''
          miniSlot.style.left = ''
          miniSlot.style.top = ''

          const miniRect = miniSlot.getBoundingClientRect()
          miniW = Math.max(1, miniRect.width)
          miniH = Math.max(1, miniRect.height)
          miniFromX = miniRect.left + window.scrollX
          miniFromY = miniRect.top + window.scrollY
        }

        miniStage.style.width = `${miniW}px`
        miniStage.style.height = `${miniH}px`

        miniToScale = Math.min(0.24, Math.max(0.14, targetDiskDia / miniW))
        miniToX = dockDiskCenterX - miniW / 2
        miniToY = dockDiskCenterY - miniH / 2
      }

      // Position hover-revealed docked player cleanly beside minimized VinylPlayer
      const miniHoverEl = miniHoverRef.current
      if (miniHoverEl) {
        const dockGap = isMobile ? 10 : 16
        const panelRight = vw - (dockDiskCenterX - diskRadius - dockGap)
        const panelBottom = Math.max(isMobile ? 14 : 20, vh - (dockDiskCenterY + 50))
        const maxPanelW = Math.max(210, dockDiskCenterX - diskRadius - dockGap - 16)
        miniHoverEl.style.setProperty('--mini-hover-right', `${panelRight}px`)
        miniHoverEl.style.setProperty('--mini-hover-bottom', `${panelBottom}px`)
        miniHoverEl.style.setProperty('--mini-hover-max-w', `${maxPanelW}px`)
      }

      return {
        fromX,
        fromY,
        toX,
        toY,
        toScale,
        miniFromX,
        miniFromY,
        miniToX,
        miniToY,
        miniToScale,
      }
    }

    metricsRef.current = computeDockMetrics()

    const ctx = gsap.context(() => {
      const dockTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroPage,
          start: 'top top',
          end: () => `+=${Math.max(320, heroPage.offsetHeight * 0.85)}`,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onRefreshInit: () => {
            metricsRef.current = computeDockMetrics()
          },
          onUpdate: (self) => {
            const dockedNow = self.progress > 0.85
            dockStage.classList.toggle('is-docked', dockedNow)
            miniStage?.classList.toggle('is-docked', dockedNow)
            if (!dockedNow && isDockedRef.current) {
              if (hoverCloseTimerRef.current) {
                clearTimeout(hoverCloseTimerRef.current)
                hoverCloseTimerRef.current = undefined
              }
              setIsDockHovered(false)
            }
            isDockedRef.current = dockedNow
            setIsDocked((prev) => (prev === dockedNow ? prev : dockedNow))
          },
        },
      })

      dockTl.fromTo(
        dockStage,
        {
          x: () => metricsRef.current.fromX,
          y: () => metricsRef.current.fromY,
          scale: 1,
          transformOrigin: 'center center',
        },
        {
          x: () => metricsRef.current.toX,
          y: () => metricsRef.current.toY,
          scale: () => metricsRef.current.toScale,
          duration: 1,
          ease: 'power2.inOut',
          immediateRender: true,
        },
        0
      )

      if (miniStage) {
        dockTl.fromTo(
          miniStage,
          {
            x: () => metricsRef.current.miniFromX,
            y: () => metricsRef.current.miniFromY,
            scale: 1,
            transformOrigin: 'center center',
          },
          {
            x: () => metricsRef.current.miniToX,
            y: () => metricsRef.current.miniToY,
            scale: () => metricsRef.current.miniToScale,
            duration: 1,
            ease: 'power2.inOut',
            immediateRender: true,
          },
          0
        )

        dockTl.fromTo(
          miniStage,
          { opacity: 1 },
          {
            opacity: 0,
            duration: 0.28,
            ease: 'power2.in',
            immediateRender: true,
          },
          0.72
        )
      }
    })

    const scheduleRefresh = () => {
      if (refreshRafRef.current) cancelAnimationFrame(refreshRafRef.current)
      refreshRafRef.current = requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })
    }

    // Re-sync after fonts load or if hero/social rail dimensions shift
    const fontsReady = document.fonts?.ready
    if (fontsReady) {
      fontsReady.then(scheduleRefresh)
    }

    let observer: ResizeObserver | null = null
    let railMutationObserver: MutationObserver | null = null
    const socialRail = document.querySelector('.social-rail')

    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(scheduleRefresh)
      observer.observe(heroSlot)
      if (socialRail) observer.observe(socialRail)
    }

    if (socialRail && typeof MutationObserver !== 'undefined') {
      railMutationObserver = new MutationObserver(scheduleRefresh)
      railMutationObserver.observe(socialRail, {
        attributes: true,
        attributeFilter: ['style'],
      })
    }

    return () => {
      if (refreshRafRef.current) cancelAnimationFrame(refreshRafRef.current)
      observer?.disconnect()
      railMutationObserver?.disconnect()
      ctx.revert()
    }
  }, [])

  useEffect(() => {
    let rafId = 0

    const resolveActiveSection = () => {
      rafId = 0
      const vh = document.documentElement.clientHeight || window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      if (window.scrollY + vh >= docHeight - 24) {
        const lastIndex = RAIL_SECTIONS.length - 1
        setActiveSectionIndex((prev) => (prev === lastIndex ? prev : lastIndex))
        return
      }

      const triggerY = vh * 0.42
      let nextIndex = 0

      for (let i = RAIL_SECTIONS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(RAIL_SECTIONS[i].id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= triggerY) {
          nextIndex = i
          break
        }
      }

      setActiveSectionIndex((prev) => (prev === nextIndex ? prev : nextIndex))
    }

    const scheduleResolve = () => {
      if (rafId) return
      rafId = requestAnimationFrame(resolveActiveSection)
    }

    scheduleResolve()
    window.addEventListener('scroll', scheduleResolve, { passive: true })
    window.addEventListener('resize', scheduleResolve, { passive: true })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', scheduleResolve)
      window.removeEventListener('resize', scheduleResolve)
    }
  }, [])

  const activeSection = RAIL_SECTIONS[activeSectionIndex]

  return (
    <div className="folio-layout" data-sound={soundEnabled ? 'on' : 'off'}>
      {/* Architectural preloader screen with outline tracer */}
      <Throbber
        minDurationMs={1000}
        autoDismissMs={3500}
        soundEnabled={soundEnabled}
        onSoundChange={setSoundEnabled}
      />

      <Navbar />
      <SocialLinks />

      {/* Vertical rotated active section label centered between social links & minimized vinyl */}
      <aside
        ref={railIndicatorRef}
        className="rail-section-indicator"
        aria-live="polite"
        aria-label={`Active section: ${activeSection.label}`}
      >
        <div className="rail-section-rotator">
          <span key={activeSection.id} className="rail-section-label">
            {activeSection.label}
          </span>
        </div>
      </aside>

      {/* Persistent VinylPlayer mount — never unmounts or resets playback across scroll */}
      <div
        className="vinyl-dock-stage"
        ref={dockStageRef}
        onMouseEnter={openDockHover}
        onMouseLeave={scheduleCloseDockHover}
        onFocus={openDockHover}
        onBlur={handleDockHoverBlur}
      >
        <VinylPlayer isPlaying={soundEnabled} onTogglePlay={handleTogglePlay} />
      </div>

      {/* Scroll-linked MiniMusicPlayer collapsing from Hero slot into docked vinyl */}
      <div className="mini-dock-stage" ref={miniStageRef} aria-hidden={isDocked}>
        <MiniMusicPlayer
          track={activeTrack}
          isPlaying={soundEnabled}
          onTogglePlay={handleTogglePlay}
          onPrev={handlePrevTrack}
          onNext={handleNextTrack}
          variant="hero"
        />
      </div>

      {/* Hover-revealed interactive player alongside the docked vinyl */}
      <div
        ref={miniHoverRef}
        className={`mini-hover-panel ${isDocked ? 'is-docked' : ''} ${isDocked && isDockHovered ? 'is-revealed' : ''}`}
        onMouseEnter={openDockHover}
        onMouseLeave={scheduleCloseDockHover}
        onFocus={openDockHover}
        onBlur={handleDockHoverBlur}
        aria-hidden={!(isDocked && isDockHovered)}
      >
        <div className="mini-hover-bridge" aria-hidden="true" />
        <MiniMusicPlayer
          track={activeTrack}
          isPlaying={soundEnabled}
          onTogglePlay={handleTogglePlay}
          onPrev={handlePrevTrack}
          onNext={handleNextTrack}
          variant="popover"
        />
      </div>

      <main className="folio-main">
        {/* Page 1: Hero Viewport */}
        <section id="home" className="hero-page" ref={heroPageRef}>
          <div className="hero-page-inner">
            <div className="hero-section">
              {/* Left Column: Brand & Editorial Statement */}
              <div className="hero-content">
                <span className="hero-eyebrow">Design & Engineering</span>

                <div className="hero-logo-container">
                  <h1 className="sr-only">Metastab</h1>
                  <img
                    src="/metastab.svg"
                    alt="Metastab"
                    className="hero-logo-img logo-light"
                  />
                  <img
                    src="/metastab_v2.svg"
                    alt="Metastab"
                    className="hero-logo-img logo-dark"
                  />
                </div>

                <p className="hero-subline">
                  Specializing in high-craft interactive systems, game development, and system architecture.
                </p>
              </div>

              {/* Right Column Layout Slot: reserves exact Hero space for persistent VinylPlayer */}
              <div className="hero-player-wrap">
                <div
                  className="hero-player-slot"
                  ref={heroSlotRef}
                  aria-hidden="true"
                />
              </div>
            </div>

            <div
              className="hero-mini-player-slot"
              ref={miniSlotRef}
              aria-hidden="true"
            />
          </div>

          {/* Centered Scroll Indicator anchored to bottom of Page 1 */}
          <div className="scroll-indicator" role="presentation" aria-hidden="true">
            <div className="scroll-indicator-line" />
            <span className="scroll-indicator-text">scroll to reveal</span>
          </div>
        </section>

        {/* Page 2: About Me Section */}
        <AboutSection />

        {/* Page 3: Main Work Section — Flagship Systems */}
        <WorkSection />

        {/* Page 4: Studio & Lab Section */}
        <StudioSection />
      </main>
    </div>
  )
}
