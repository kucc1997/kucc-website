'use client'

import { useEffect, useState } from 'react'

const STORAGE_KEY = 'kucc-loader-shown'

export default function SiteLoader() {
  const [visible, setVisible] = useState(true)
  const [fading, setFading] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Skip on repeat visits within the same tab session or when reduced motion is requested
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let alreadyShown = false
    try {
      alreadyShown = sessionStorage.getItem(STORAGE_KEY) === '1'
    } catch {
      // ignore storage errors
    }

    if (prefersReduced || alreadyShown) {
      setProgress(100)
      setVisible(false)
      return
    }

    let cancelled = false
    let rafId = 0
    let doneTimeout: ReturnType<typeof setTimeout> | undefined
    let ready = document.readyState === 'complete'
    let target = ready ? 100 : 35
    let current = 0
    const startedAt = performance.now()
    const MIN_DURATION = 550 // crisp, fast intro without delaying the site
    const MAX_WAIT = 2200 // hard cap so slow networks never block viewing

    const markReady = () => {
      ready = true
      target = 100
    }

    // Track real loading milestones
    if (!ready) {
      if (document.readyState === 'interactive') {
        target = Math.max(target, 65)
      }
      const onReadyState = () => {
        if (document.readyState === 'interactive') target = Math.max(target, 65)
        if (document.readyState === 'complete') markReady()
      }
      document.addEventListener('readystatechange', onReadyState)
      window.addEventListener('load', markReady, { once: true })

      // Fonts readiness nudges progression forward
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (!cancelled) target = Math.max(target, 85)
        })
      }

      // Safety cap so loader never hangs on slow third-party resources
      const capTimer = setTimeout(markReady, MAX_WAIT)

      const cleanupListeners = () => {
        document.removeEventListener('readystatechange', onReadyState)
        window.removeEventListener('load', markReady)
        clearTimeout(capTimer)
      }

      const tick = (now: number) => {
        if (cancelled) return
        const elapsed = now - startedAt
        const step = ready && elapsed >= MIN_DURATION ? (target - current) * 0.28 + 3 : (target - current) * 0.08 + 0.4
        current = Math.min(target, current + step)
        if (ready && elapsed >= MIN_DURATION && current >= 99.2) {
          current = 100
        }
        setProgress(Math.round(current))

        if (current >= 100 && ready && elapsed >= MIN_DURATION) {
          cleanupListeners()
          try {
            sessionStorage.setItem(STORAGE_KEY, '1')
          } catch {
            // ignore
          }
          setFading(true)
          doneTimeout = setTimeout(() => {
            if (!cancelled) setVisible(false)
          }, 280)
          return
        }
        rafId = requestAnimationFrame(tick)
      }

      rafId = requestAnimationFrame(tick)

      return () => {
        cancelled = true
        cancelAnimationFrame(rafId)
        if (doneTimeout) clearTimeout(doneTimeout)
        cleanupListeners()
      }
    }

    // Already complete on mount: quick smooth sweep to 100%
    const tick = (now: number) => {
      if (cancelled) return
      const elapsed = now - startedAt
      const ratio = Math.min(1, elapsed / MIN_DURATION)
      // easeOutCubic for snappy finish
      const eased = 1 - Math.pow(1 - ratio, 3)
      setProgress(Math.round(eased * 100))

      if (ratio >= 1) {
        try {
          sessionStorage.setItem(STORAGE_KEY, '1')
        } catch {
          // ignore
        }
        setFading(true)
        doneTimeout = setTimeout(() => {
          if (!cancelled) setVisible(false)
        }, 280)
        return
      }
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      if (doneTimeout) clearTimeout(doneTimeout)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading Kathmandu University Computer Club, ${progress}%`}
      className={`bg-page fixed inset-0 z-[100] flex flex-col items-center justify-center transition-opacity duration-300 ease-out ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-6 px-6">
        <div className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/kucc-logo.svg"
            alt="KUCC logo"
            width={112}
            height={112}
            decoding="sync"
            className="h-full w-full object-contain"
          />
        </div>

        <div className="flex w-56 flex-col gap-2 sm:w-64">
          <div className="bg-[var(--color-line)] h-[3px] w-full overflow-hidden">
            <div
              className="bg-brand h-full origin-left transition-transform duration-75 ease-out will-change-transform"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs tracking-wider">
            <span className="text-muted-c font-semibold uppercase">KUCC</span>
            <span className="text-brand font-semibold tabular-nums">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
