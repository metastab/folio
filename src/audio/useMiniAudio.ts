import { useCallback, useEffect, useRef, useState } from 'react'
import type { TrackItem } from './tracks'

export interface MiniAudioControls {
  currentTime: number
  duration: number
  seekToRatio: (ratio: number) => void
}

function resolvePreferredSources(track: TrackItem): string[] {
  const sources: string[] = []
  const probe = typeof document !== 'undefined' ? document.createElement('audio') : null
  const canPlayOpus = Boolean(
    probe && (probe.canPlayType('audio/ogg; codecs=opus') || probe.canPlayType('audio/opus'))
  )

  if (canPlayOpus) {
    sources.push(track.opusSrc)
    if (track.mp3Src) sources.push(track.mp3Src)
  } else {
    if (track.mp3Src) sources.push(track.mp3Src)
    sources.push(track.opusSrc)
  }

  return sources
}

export function useMiniAudio(
  track: TrackItem,
  isPlaying: boolean,
  onEnded?: () => void
): MiniAudioControls {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const isPlayingRef = useRef(isPlaying)
  const onEndedRef = useRef(onEnded)
  const fallbackQueueRef = useRef<string[]>([])

  const [progress, setProgress] = useState({
    trackId: track.id,
    currentTime: 0,
    duration: 0,
  })

  useEffect(() => {
    isPlayingRef.current = isPlaying
  }, [isPlaying])

  useEffect(() => {
    onEndedRef.current = onEnded
  }, [onEnded])

  // Load new track sources whenever the selected track changes
  useEffect(() => {
    if (typeof Audio === 'undefined') return

    const audio = audioRef.current ?? new Audio()
    audioRef.current = audio
    audio.volume = 0.72
    audio.preload = 'metadata'

    const sources = resolvePreferredSources(track)
    const [primary, ...rest] = sources
    fallbackQueueRef.current = rest

    const syncProgress = () => {
      const nextDuration = Number.isFinite(audio.duration) ? audio.duration : 0
      setProgress({
        trackId: track.id,
        currentTime: audio.currentTime,
        duration: nextDuration,
      })
    }

    const handleError = () => {
      const nextFallback = fallbackQueueRef.current.shift()
      if (!nextFallback) return
      audio.src = nextFallback
      audio.load()
      if (isPlayingRef.current) {
        void audio.play().catch(() => undefined)
      }
    }

    const handleEnded = () => {
      onEndedRef.current?.()
    }

    audio.addEventListener('loadedmetadata', syncProgress)
    audio.addEventListener('durationchange', syncProgress)
    audio.addEventListener('timeupdate', syncProgress)
    audio.addEventListener('error', handleError)
    audio.addEventListener('ended', handleEnded)

    if (primary) {
      audio.src = primary
      audio.load()
      if (isPlayingRef.current) {
        void audio.play().catch(() => undefined)
      }
    }

    return () => {
      audio.removeEventListener('loadedmetadata', syncProgress)
      audio.removeEventListener('durationchange', syncProgress)
      audio.removeEventListener('timeupdate', syncProgress)
      audio.removeEventListener('error', handleError)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [track])

  // Play or pause without resetting current playback timestamp
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      void audio.play().catch(() => undefined)
    } else {
      audio.pause()
    }
  }, [isPlaying])

  // Cleanup audio element on unmount
  useEffect(() => {
    return () => {
      const audio = audioRef.current
      if (!audio) return
      audio.pause()
      audio.src = ''
      audioRef.current = null
    }
  }, [])

  const seekToRatio = useCallback(
    (ratio: number) => {
      const audio = audioRef.current
      if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return

      const clamped = Math.max(0, Math.min(1, ratio))
      const targetTime = clamped * audio.duration
      audio.currentTime = targetTime
      setProgress({
        trackId: track.id,
        currentTime: targetTime,
        duration: audio.duration,
      })
    },
    [track.id]
  )

  return {
    currentTime: progress.trackId === track.id ? progress.currentTime : 0,
    duration: progress.trackId === track.id ? progress.duration : 0,
    seekToRatio,
  }
}
