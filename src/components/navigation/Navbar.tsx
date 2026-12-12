import React, { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Activity,
  AlertTriangle,
  Apple,
  ArrowRight,
  Award,
  BarChart3,
  BellRing,
  BookMarked,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  CalendarCheck,
  ChevronDown,
  Clock,
  Compass,
  Flame,
  GraduationCap,
  Heart,
  HeartPulse,
  IndianRupee,
  Laptop,
  Layers,
  LayoutGrid,
  LifeBuoy,
  Menu,
  MessageSquareText,
  Newspaper,
  Package,
  PieChart,
  Receipt,
  RefreshCw,
  Route,
  Scale,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
  Target,
  TrendingUp,
  Users,
  X,
} from 'lucide-react'
import { NAV_MENUS } from '../../data/navigation'
import type { NavMenuConfig } from '../../types'

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Activity,
  AlertTriangle,
  Apple,
  Award,
  BarChart3,
  BellRing,
  BookMarked,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  CalendarCheck,
  Clock,
  Compass,
  Flame,
  GraduationCap,
  Heart,
  HeartPulse,
  IndianRupee,
  Laptop,
  Layers,
  LayoutGrid,
  LifeBuoy,
  MessageSquareText,
  Newspaper,
  Package,
  PieChart,
  Receipt,
  RefreshCw,
  Route,
  Scale,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
  Target,
  TrendingUp,
  Users,
}

export const Navbar: React.FC = () => {
  const location = useLocation()
  const [openMenu, setOpenMenu] = useState<NavMenuConfig['id'] | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState<NavMenuConfig['id'] | null>('features')
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setOpenMenu(null)
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [])

  const activeConfig = NAV_MENUS.find((m) => m.id === openMenu)

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E8DFDB]/90 bg-[#FCF9F5]/88 shadow-[0_6px_28px_rgba(36,23,28,0.06)] backdrop-blur-xl'
          : 'border-b border-transparent bg-[#FCF9F5]/95 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Authentic Meeticulous Logo */}
        <Link
          to="/"
          aria-label="Meeticulous Home"
          className="flex shrink-0 items-center gap-2.5 rounded-lg py-1 focus-visible:outline-[#C6A46C]"
        >
          <img
            src="/brand/mt-wordmark-full-color.svg"
            alt="Meeticulous"
            className="h-6 w-auto sm:h-7"
          />
        </Link>

        {/* Desktop Primary Links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_MENUS.map((menu) => {
            const isOpen = openMenu === menu.id
            return (
              <button
                key={menu.id}
                type="button"
                aria-expanded={isOpen}
                aria-controls={`megamenu-${menu.id}`}
                onClick={() => setOpenMenu(isOpen ? null : menu.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isOpen
                    ? 'bg-[#F4DFE5] text-[#970D38]'
                    : 'text-[#24171C] hover:bg-[#F6EFE7] hover:text-[#970D38]'
                }`}
              >
                {menu.label}
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            )
          })}

          <Link
            to="/pricing"
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              location.pathname === '/pricing'
                ? 'bg-[#F4DFE5] text-[#970D38]'
                : 'text-[#24171C] hover:bg-[#F6EFE7] hover:text-[#970D38]'
            }`}
          >
            Pricing
          </Link>

          <Link
            to="/explore"
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              location.pathname === '/explore'
                ? 'bg-[#F4DFE5] text-[#970D38]'
                : 'text-[#24171C] hover:bg-[#F6EFE7] hover:text-[#970D38]'
            }`}
          >
            Experts
          </Link>
        </nav>

        {/* Desktop Right CTAs */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <Link
            to="/become-a-host"
            className="whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold text-[#6F6065] transition-colors hover:bg-[#F6EFE7] hover:text-[#24171C]"
          >
            Sign in
          </Link>
          <Link
            to="/booking"
            className="inline-flex whitespace-nowrap items-center gap-2 rounded-full bg-[#970D38] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#720B2D] hover:shadow-md active:scale-[0.98] xl:px-5"
          >
            Try Booking Demo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            to="/booking"
            className="rounded-full bg-[#970D38] px-3.5 py-2 text-xs font-semibold text-white shadow-xs"
          >
            Book demo
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E8DFDB] bg-white text-[#24171C]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu Panel */}
      {activeConfig && (
        <div
          id={`megamenu-${activeConfig.id}`}
          role="region"
          aria-label={`${activeConfig.label} submenu`}
          className="absolute inset-x-0 top-full z-50 border-b border-[#E8DFDB] bg-white/98 shadow-[0_24px_56px_rgba(36,23,28,0.13)] backdrop-blur-xl"
        >
          <div className="mx-auto grid max-w-[1380px] gap-8 px-6 py-8 lg:grid-cols-12 lg:px-8">
            <div
              className={`grid gap-6 ${
                activeConfig.promo ? 'lg:col-span-8' : 'lg:col-span-12'
              } ${activeConfig.columns.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}
            >
              {activeConfig.columns.map((col) => (
                <div key={col.heading}>
                  <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#6F6065]">
                    {col.heading}
                  </p>
                  <ul className="space-y-1">
                    {col.items.map((item) => {
                      const Icon = item.iconName ? ICON_MAP[item.iconName] : null
                      return (
                        <li key={item.href + item.label}>
                          <Link
                            to={item.href}
                            onClick={() => setOpenMenu(null)}
                            className="group flex items-start gap-3 rounded-xl px-2.5 py-2 transition-colors hover:bg-[#FCF9F5]"
                          >
                            {Icon && (
                              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F4DFE5]/65 text-[#970D38] transition-colors group-hover:bg-[#970D38] group-hover:text-white">
                                <Icon className="h-4 w-4" aria-hidden="true" />
                              </span>
                            )}
                            <div>
                              <span className="block text-sm font-semibold text-[#24171C] group-hover:text-[#970D38]">
                                {item.label}
                              </span>
                              {item.description && (
                                <span className="mt-0.5 block text-xs leading-snug text-[#6F6065]">
                                  {item.description}
                                </span>
                              )}
                            </div>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>

            {activeConfig.promo && (
              <div className="lg:col-span-4">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E8DFDB] bg-gradient-to-br from-[#FCF9F5] via-[#F4DFE5]/45 to-[#F6EFE7] p-6">
                  <div>
                    <span className="inline-block rounded-full bg-[#970D38] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                      {activeConfig.promo.eyebrow}
                    </span>
                    <h3 className="mt-3 text-xl font-bold tracking-tight text-[#24171C]">
                      {activeConfig.promo.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6F6065]">
                      {activeConfig.promo.description}
                    </p>

                    {/* Illustrated UI mini-preview inside mega menu */}
                    <div className="mt-4 rounded-xl border border-[#E8DFDB] bg-white p-3.5 shadow-xs">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#24171C]">meeticulous.com/you</span>
                        <span className="rounded-full bg-[#27845C]/12 px-2 py-0.5 font-semibold text-[#27845C]">
                          UPI Live
                        </span>
                      </div>
                      <div className="mt-2.5 flex gap-1.5">
                        {['10:30 AM', '02:00 PM', '04:30 PM'].map((slot, i) => (
                          <span
                            key={slot}
                            className={`rounded-lg px-2 py-1 text-[11px] font-medium ${
                              i === 1
                                ? 'bg-[#970D38] text-white'
                                : 'border border-[#E8DFDB] bg-[#FCF9F5] text-[#6F6065]'
                            }`}
                          >
                            {slot}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Link
                    to={activeConfig.promo.href}
                    onClick={() => setOpenMenu(null)}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#970D38] hover:text-[#720B2D]"
                  >
                    {activeConfig.promo.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-74px)] overflow-y-auto border-b border-[#E8DFDB] bg-[#FCF9F5] px-4 pb-6 pt-3 lg:hidden">
          <div className="space-y-2">
            {NAV_MENUS.map((menu) => {
              const expanded = mobileExpanded === menu.id
              return (
                <div key={menu.id} className="overflow-hidden rounded-2xl border border-[#E8DFDB] bg-white">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setMobileExpanded(expanded ? null : menu.id)}
                    className="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-bold text-[#24171C]"
                  >
                    {menu.label}
                    <ChevronDown
                      className={`h-4 w-4 text-[#6F6065] transition-transform ${expanded ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {expanded && (
                    <div className="border-t border-[#E8DFDB] bg-[#FCF9F5]/70 px-4 py-3 space-y-4">
                      {menu.columns.map((col) => (
                        <div key={col.heading}>
                          <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#6F6065]">
                            {col.heading}
                          </p>
                          <div className="grid grid-cols-1 gap-1">
                            {col.items.map((item) => (
                              <Link
                                key={item.href + item.label}
                                to={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="rounded-lg px-2 py-2 text-sm font-medium text-[#24171C] hover:bg-white hover:text-[#970D38]"
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}

            <div className="grid grid-cols-2 gap-2 pt-1">
              <Link
                to="/pricing"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-[#E8DFDB] bg-white px-4 py-3 text-center text-sm font-semibold text-[#24171C]"
              >
                Pricing
              </Link>
              <Link
                to="/explore"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-[#E8DFDB] bg-white px-4 py-3 text-center text-sm font-semibold text-[#24171C]"
              >
                Experts
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-2 pt-2">
              <Link
                to="/become-a-host"
                onClick={() => setMobileOpen(false)}
                className="rounded-full border border-[#E8DFDB] bg-white px-5 py-3 text-center text-sm font-semibold text-[#24171C]"
              >
                Become a Host (Free)
              </Link>
              <Link
                to="/booking"
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-[#970D38] px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Try Interactive Booking Demo
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
