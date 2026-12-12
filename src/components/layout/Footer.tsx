import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUp, Mail, MessageCircle } from 'lucide-react'
import { FOOTER_COLUMNS, FOOTER_MARQUEE_ITEMS, SOCIAL_LINKS } from '../../data/navigation'

interface FooterProps {
  onOpenCookieSettings: () => void
}

export const Footer: React.FC<FooterProps> = ({ onOpenCookieSettings }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#45091E] text-white">
      {/* Subtle Marquee Strip */}
      <div className="mt-marquee-container overflow-hidden border-b border-white/10 bg-[#720B2D]/60 py-3">
        <div className="mt-marquee-track flex items-center gap-8 text-xs font-semibold tracking-wide text-[#F4DFE5]">
          {[...FOOTER_MARQUEE_ITEMS, ...FOOTER_MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-3 whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C6A46C]" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        {/* Top Conversion Band */}
        <div className="mb-12 flex flex-col justify-between gap-6 rounded-3xl border border-white/12 bg-[#720B2D]/45 p-7 sm:p-9 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C6A46C]">
              Meeticulous · Built in India
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              One calm booking page for scheduling, UPI payments &amp; reminders.
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#F4DFE5]/85">
              Start on Starter free forever, or test the complete interactive booking &amp; calculator workflows right inside this redesign concept.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/booking"
              className="rounded-full bg-white px-6 py-3 text-sm font-bold text-[#970D38] shadow-sm transition hover:bg-[#F4DFE5]"
            >
              Try Booking Demo
            </Link>
            <Link
              to="/pricing"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Compare Starter vs Pro
            </Link>
          </div>
        </div>

        {/* Brand + Columns */}
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Meeticulous Home" className="inline-block">
              <img
                src="/brand/mt-wordmark-inverse.svg"
                alt="Meeticulous"
                className="h-7 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F4DFE5]/80">
              India-first appointment scheduling, upfront UPI checkout via Razorpay, two-way Google Calendar sync, and automated WhatsApp &amp; email reminders.
            </p>

            {/* Verified Support & Social Destinations */}
            <div className="mt-6 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#F4DFE5] transition hover:border-white/35 hover:bg-white/12"
                >
                  {s.label === 'Email' && <Mail className="h-3.5 w-3.5" aria-hidden="true" />}
                  {s.label === 'WhatsApp' && <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />}
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-5 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#C6A46C]">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.href + link.label}>
                      {link.isExternal ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="text-[#F4DFE5]/80 transition hover:text-white hover:underline"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          to={link.href}
                          className="text-[#F4DFE5]/80 transition hover:text-white hover:underline"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal & Redesign Disclosure */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/12 pt-8 text-xs text-[#F4DFE5]/75 md:flex-row md:items-center">
          <div className="space-y-1">
            <p>© 2026 Meeticulous. Operated by Rajmudra Media LLP · Built in India.</p>
            <p className="text-[#F4DFE5]/65">
              Independent redesign concept created for demonstration. Simulated booking checkout and sample analytics do not process real payments or create live appointments.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenCookieSettings}
              className="font-semibold text-[#F4DFE5] underline-offset-4 hover:underline"
            >
              Cookie settings
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 font-semibold text-white transition hover:bg-white/10"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
