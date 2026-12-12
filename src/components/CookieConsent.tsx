import React, { useState } from 'react'
import { Cookie, SlidersHorizontal, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { BASE_LIVE_URL } from '../data/navigation'
import type { CookiePreferences } from '../types'
import { Button } from './Button'

export interface CookieConsentProps {
  isOpen: boolean
  preferences: CookiePreferences
  onSavePreferences: (prefs: CookiePreferences) => void
  onDismissBar: () => void
}

/**
 * Non-obstructive cookie consent interface:
 * - Compact slim bottom-right dock on initial visit so hero & testimonials stay unobstructed
 *   at both 375px mobile and 1280px desktop.
 * - Expands into an accessible preference modal only when the user clicks "Customize".
 */
export const CookieConsent: React.FC<CookieConsentProps> = ({
  isOpen,
  preferences,
  onSavePreferences,
  onDismissBar,
}) => {
  const [customizeOpen, setCustomizeOpen] = useState(false)
  const [analytics, setAnalytics] = useState(preferences.analytics)
  const [marketing, setMarketing] = useState(preferences.marketing)
  const shouldReduceMotion = useReducedMotion()

  const handleAcceptAll = () => {
    onSavePreferences({
      necessary: true,
      analytics: true,
      marketing: true,
      savedAt: new Date().toISOString(),
    })
    setCustomizeOpen(false)
  }

  const handleRejectOptional = () => {
    onSavePreferences({
      necessary: true,
      analytics: false,
      marketing: false,
      savedAt: new Date().toISOString(),
    })
    setCustomizeOpen(false)
  }

  const handleSaveCustom = () => {
    onSavePreferences({
      necessary: true,
      analytics,
      marketing,
      savedAt: new Date().toISOString(),
    })
    setCustomizeOpen(false)
  }

  return (
    <>
      {/* Slim, non-obstructive compact bar */}
      <AnimatePresence>
        {isOpen && !customizeOpen && (
          <motion.aside
            aria-label="Cookie notice"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed bottom-3 left-3 right-3 z-30 rounded-2xl border border-[#E8CED4] bg-white/95 px-3.5 py-2.5 shadow-[0_10px_28px_rgba(43,10,20,0.12)] backdrop-blur-sm sm:bottom-4 sm:left-auto sm:right-4 sm:w-[400px]"
          >
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FBE3E8] text-[#960D32]">
                <Cookie className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11.5px] leading-snug text-[#4A2E35]">
                    <strong className="font-bold text-[#960D32]">Cookies:</strong> Essential only
                    unless you allow analytics.{' '}
                    <a
                      href={`${BASE_LIVE_URL}/privacy`}
                      className="font-semibold text-[#960D32] underline underline-offset-2 hover:text-[#7A0A28]"
                    >
                      Privacy
                    </a>
                  </p>
                  <button
                    type="button"
                    aria-label="Dismiss cookie notice"
                    onClick={onDismissBar}
                    className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[#6B524F] hover:bg-[#FBE3E8]/60 hover:text-[#960D32] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setCustomizeOpen(true)}
                    leftIcon={<SlidersHorizontal className="h-3 w-3" aria-hidden="true" />}
                    className="h-7 px-2.5 text-[11px]"
                  >
                    Customize
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleRejectOptional}
                    className="h-7 px-2.5 text-[11px]"
                  >
                    Reject
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={handleAcceptAll}
                    className="h-7 px-3 text-[11px]"
                  >
                    Accept
                  </Button>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Accessible Preferences Dialog when user explicitly clicks Customize */}
      <AnimatePresence>
        {customizeOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#2B0A14]/45 p-3 backdrop-blur-[2px] sm:items-center sm:p-4">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cookie-dialog-title"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="w-full max-w-md rounded-2xl border border-[#E8CED4] bg-white p-5 shadow-2xl sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FBE3E8] text-[#960D32]">
                    <Cookie className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2
                      id="cookie-dialog-title"
                      className="font-display text-lg font-extrabold text-[#960D32]"
                    >
                      Cookie settings
                    </h2>
                    <p className="text-xs text-[#6B524F]">
                      Choose what we may store on this device.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Close cookie settings"
                  onClick={() => setCustomizeOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#6B524F] hover:bg-[#FBE3E8]/60 hover:text-[#960D32] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start justify-between gap-4 rounded-xl border border-[#F3E1E5] bg-[#FBF5F3] p-3.5">
                  <div>
                    <p className="text-xs font-bold text-[#2B0A14]">Necessary</p>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed text-[#6B524F]">
                      Keeps the site working and secure. Always on.
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#FBE3E8] px-2.5 py-1 text-[10px] font-bold uppercase text-[#960D32]">
                    Always on
                  </span>
                </div>

                <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-[#E8CED4] bg-white p-3.5 hover:bg-[#FFF7F9]">
                  <div>
                    <span className="block text-xs font-bold text-[#2B0A14]">Analytics</span>
                    <span className="mt-0.5 block text-[11.5px] leading-relaxed text-[#6B524F]">
                      Helps us understand which pages and host stories are read most.
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={analytics}
                    onChange={(e) => setAnalytics(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#960D32]"
                  />
                </label>

                <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-[#E8CED4] bg-white p-3.5 hover:bg-[#FFF7F9]">
                  <div>
                    <span className="block text-xs font-bold text-[#2B0A14]">Marketing</span>
                    <span className="mt-0.5 block text-[11.5px] leading-relaxed text-[#6B524F]">
                      Measures ad performance and helps reach new hosts.
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={marketing}
                    onChange={(e) => setMarketing(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#960D32]"
                  />
                </label>
              </div>

              <div className="mt-5 flex items-center justify-end gap-2.5">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setCustomizeOpen(false)}
                >
                  Back
                </Button>
                <Button variant="primary" size="sm" onClick={handleSaveCustom}>
                  Save preferences
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
