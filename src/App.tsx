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
}

const PLATTER_DIA_RATIO = 204 / 260
const PLATTER_CENTER_X_RATIO = 128 / 260
const PLATTER_RIGHT_OVERHANG_RATIO = 116 / 260
const PLATTER_RADIUS_RATIO = 102 / 260
const HERO_HOVER_GAP_PX = 26

function applyHeroHoverLayout(
  miniHoverEl: HTMLDivElement,
  platterCenterX: number,
  platterBottomY: number,
  vw: number,
  vh: number,
  railLeft: number | null,
  isMobile: boolean
) {
  const hoverW = Math.min(350, vw - 32)
  const hoverH = Math.round(miniHoverEl.offsetHeight || 132)
  const maxRightEdge = railLeft !== null && !isMobile ? railLeft - 24 : vw - 16
  const leftPos = Math.max(16, Math.min(maxRightEdge - hoverW, platterCenterX - hoverW / 2))
  const topPos = Math.max(16, Math.min(vh - hoverH - 18, platterBottomY + HERO_HOVER_GAP_PX))

  miniHoverEl.style.setProperty('--mini-hero-left', `${Math.round(leftPos)}px`)
  miniHoverEl.style.setProperty('--mini-hero-top', `${Math.round(topPos)}px`)
  miniHoverEl.style.setProperty('--mini-hero-w', `${Math.round(hoverW)}px`)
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
  const dockStageRef = useRef<HTMLDivElement | null>(null)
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

  const handleSelectTrack = (index: number) => {
    if (index < 0 || index >= PORTFOLIO_TRACKS.length) return
    setTrackIndex(index)
    setSoundEnabled(true)
  }

  const { currentTime, duration, seekToRatio } = useMiniAudio(
    activeTrack,
    soundEnabled,
    handleNextTrack
  )

  const updateHeroHoverPosition = () => {
    const dockStage = dockStageRef.current
    const miniHoverEl = miniHoverRef.current
    if (!dockStage || !miniHoverEl || isDockedRef.current) return

    const rect = dockStage.getBoundingClientRect()
    const vw = document.documentElement.clientWidth || window.innerWidth
    const vh = document.documentElement.clientHeight || window.innerHeight
    const rail = document.querySelector('.social-rail')
    const railLeft = rail ? rail.getBoundingClientRect().left : null

    applyHeroHoverLayout(
      miniHoverEl,
      rect.left + rect.width * PLATTER_CENTER_X_RATIO,
      rect.top + rect.height * (0.5 + PLATTER_RADIUS_RATIO),
      vw,
      vh,
      railLeft,
      vw <= 768
    )
  }

  const openDockHover = () => {
    if (hoverCloseTimerRef.current) {
      clearTimeout(hoverCloseTimerRef.current)
      hoverCloseTimerRef.current = undefined
    }
    if (!isDockedRef.current) {
      updateHeroHoverPosition()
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
    const dockStage = dockStageRef.current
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

      const targetDiskDia = isMobile
        ? 48
        : Math.min(62, Math.max(52, vw * 0.04))
      const targetBoxSize = targetDiskDia / PLATTER_DIA_RATIO
      const toScale = targetBoxSize / slotW

      // Ensure 100% of minimized turntable stays completely visible inside viewport
      const rightOverhang = targetBoxSize * PLATTER_RIGHT_OVERHANG_RATIO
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
      const dockBoxCenterX = dockDiskCenterX + targetBoxSize * (0.5 - PLATTER_CENTER_X_RATIO)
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

      // Position hover-revealed player for both Hero (below platter) and Docked (left of vinyl)
      const miniHoverEl = miniHoverRef.current
      if (miniHoverEl) {
        const dockGap = isMobile ? 12 : 18
        const hoverH = Math.round(miniHoverEl.offsetHeight || 132)

        const panelRight = vw - (dockDiskCenterX - diskRadius - dockGap)
        const panelBottom = Math.max(
          isMobile ? 16 : 24,
          vh - (dockDiskCenterY + Math.round(hoverH * 0.35))
        )
        const maxPanelW = Math.max(220, dockDiskCenterX - diskRadius - dockGap - 16)
        miniHoverEl.style.setProperty('--mini-hover-right', `${panelRight}px`)
        miniHoverEl.style.setProperty('--mini-hover-bottom', `${panelBottom}px`)
        miniHoverEl.style.setProperty('--mini-hover-max-w', `${maxPanelW}px`)

        applyHeroHoverLayout(
          miniHoverEl,
          slotRect.left + window.scrollX + slotW * PLATTER_CENTER_X_RATIO,
          heroCenterY + slotH * PLATTER_RADIUS_RATIO,
          vw,
          vh,
          rail ? rail.getBoundingClientRect().left : null,
          isMobile
        )
      }

      return { fromX, fromY, toX, toY, toScale }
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
            if (dockedNow !== isDockedRef.current) {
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
        <VinylPlayer
          isPlaying={soundEnabled}
          onTogglePlay={handleTogglePlay}
          artworkSrc={activeTrack.artworkSrc}
          trackTitle={activeTrack.title}
        />
      </div>

      {/* Hover-revealed interactive player whenever VinylPlayer or player is hovered */}
      <div
        ref={miniHoverRef}
        className={`mini-hover-panel ${isDocked ? 'is-docked' : 'is-hero'} ${isDockHovered ? 'is-revealed' : ''}`}
        onMouseEnter={openDockHover}
        onMouseLeave={scheduleCloseDockHover}
        onFocus={openDockHover}
        onBlur={handleDockHoverBlur}
        aria-hidden={!isDockHovered}
      >
        <div className="mini-hover-bridge" aria-hidden="true" />
        <MiniMusicPlayer
          track={activeTrack}
          tracks={PORTFOLIO_TRACKS}
          isPlaying={soundEnabled}
          currentTime={currentTime}
          duration={duration}
          onTogglePlay={handleTogglePlay}
          onPrev={handlePrevTrack}
          onNext={handleNextTrack}
          onSeek={seekToRatio}
          onSelectTrack={handleSelectTrack}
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
