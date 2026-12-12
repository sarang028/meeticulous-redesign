import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, MapPin, Package, Video } from 'lucide-react'
import { EXPERTS_DATA, HOST_BADGES, getExpertByUsername } from '../data/experts'
import { formatINR } from '../utils/format'
import { PageMeta } from '../components/ui/PageMeta'
import { HostBadgeArtwork } from '../components/badges/HostBadgeArtwork'

export const ExpertProfilePage: React.FC<{ forcedUsername?: string }> = ({ forcedUsername }) => {
  const { username } = useParams<{ username: string }>()
  const host = getExpertByUsername(forcedUsername || username || '') || EXPERTS_DATA[0]
  const firstService = host.services[0]
  const lowestPaid = host.services
    .filter((s) => s.priceInr > 0)
    .sort((a, b) => a.priceInr - b.priceInr)[0]

  return (
    <main id="main-content" className="pb-20 sm:pb-16">
      <PageMeta
        title={`${host.name} — ${host.title} in ${host.location}`}
        description={host.bio}
      />

      <section className="border-b border-[#E8DFDB] bg-editorial-grid py-12 sm:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6F6065] hover:text-[#970D38]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Experts Marketplace
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Profile Column */}
            <div className="space-y-8 lg:col-span-8">
              <div className="rounded-[28px] border border-[#E8DFDB] bg-white p-6 shadow-xs sm:p-8">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                  {host.photo ? (
                    <img
                      src={host.photo}
                      alt={host.name}
                      className="h-24 w-24 rounded-full border-2 border-[#F4DFE5] object-cover shadow-sm"
                    />
                  ) : (
                    <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-2 border-[#E8DFDB] bg-[#F4DFE5] text-2xl font-extrabold text-[#970D38]">
                      {host.initials}
                    </div>
                  )}

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h1 className="text-3xl font-extrabold tracking-tight text-[#24171C]">
                        {host.name}
                      </h1>
                      <div className="flex items-center gap-1.5">
                        {host.badges.map((b) => (
                          <HostBadgeArtwork key={b} slug={b} size="sm" useOfficialAsset={false} />
                        ))}
                      </div>
                    </div>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-sm font-semibold text-[#6F6065]">
                      <span>{host.title}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#970D38]" aria-hidden="true" />
                        {host.location}
                      </span>
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3 text-xs tabular-nums">
                      <span className="rounded-full bg-[#FCF9F5] border border-[#E8DFDB] px-3 py-1 font-bold text-[#24171C]">
                        {host.servicesCount} Services
                      </span>
                      <span className="rounded-full bg-[#FCF9F5] border border-[#E8DFDB] px-3 py-1 font-bold text-[#24171C]">
                        {host.bookingsCount} Bookings
                      </span>
                      <span className="rounded-full bg-[#F4DFE5]/65 px-3 py-1 font-bold text-[#970D38]">
                        {host.badges.length} Reference Badges
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-6 text-base leading-relaxed text-[#6F6065]">{host.bio}</p>

                {host.socialLinks && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {host.socialLinks.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="rounded-full border border-[#E8DFDB] bg-[#FCF9F5] px-3.5 py-1.5 text-xs font-semibold text-[#24171C] hover:border-[#970D38] hover:text-[#970D38]"
                      >
                        {s.label} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Badges Detail Strip */}
              <div className="rounded-[24px] border border-[#E8DFDB] bg-white p-6">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-[#24171C]">Reference Host Credentials</h2>
                  <Link to="/badges" className="text-xs font-bold text-[#970D38] hover:underline">
                    About Host Badges →
                  </Link>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {host.badges.map((slug) => {
                    const badge = HOST_BADGES.find((b) => b.slug === slug)!
                    return (
                      <div
                        key={slug}
                        className="flex items-center gap-3 rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-3.5"
                      >
                        <HostBadgeArtwork slug={slug} size="md" />
                        <div>
                          <p className="text-xs font-bold text-[#24171C]">{badge.name}</p>
                          <p className="text-[11px] text-[#6F6065]">{badge.subtitle}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Bookable Services List */}
              <div>
                <h2 className="text-2xl font-extrabold text-[#24171C]">Available 1:1 Services</h2>
                <div className="mt-4 space-y-4">
                  {host.services.map((service) => (
                    <article
                      key={service.slug}
                      className="flex flex-col justify-between gap-4 rounded-[24px] border border-[#E8DFDB] bg-white p-6 shadow-xs sm:flex-row sm:items-center"
                    >
                      <div className="max-w-xl">
                        <h3 className="text-lg font-bold text-[#24171C]">
                          <Link
                            to={`/${host.username}/${service.slug}`}
                            className="hover:text-[#970D38]"
                          >
                            {service.title}
                          </Link>
                        </h3>
                        <p className="mt-1.5 text-sm text-[#6F6065]">{service.description}</p>
                        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-medium text-[#6F6065] tabular-nums">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-[#970D38]" aria-hidden="true" />
                            {service.durationMinutes} min
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Video className="h-3.5 w-3.5 text-[#27845C]" aria-hidden="true" />
                            {service.mode}
                          </span>
                          {service.bookingsCount ? <span>× {service.bookingsCount} booked</span> : null}
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-row items-center justify-between gap-3 sm:flex-col sm:items-end">
                        <span className="text-xl font-extrabold text-[#24171C] tabular-nums">
                          {service.priceInr === 0 ? 'Free' : formatINR(service.priceInr)}
                        </span>
                        <Link
                          to={`/book/${host.username}/${service.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#970D38] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#720B2D]"
                        >
                          Schedule It
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* Digital Products / Courses */}
              {(host.digitalProductsNote || host.coursesNote || host.membershipNote) && (
                <div className="rounded-[24px] border border-[#E8DFDB] bg-[#F6EFE7]/70 p-6">
                  <h2 className="flex items-center gap-2 text-lg font-bold text-[#24171C]">
                    <Package className="h-4 w-4 text-[#970D38]" aria-hidden="true" />
                    Also from {host.name.split(' ')[0]}
                  </h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3 text-xs">
                    {host.digitalProductsNote && (
                      <div className="rounded-2xl border border-[#E8DFDB] bg-white p-4">
                        <p className="font-bold text-[#970D38]">Digital Products</p>
                        <p className="mt-1 font-semibold text-[#24171C]">
                          {host.digitalProductsNote}
                        </p>
                      </div>
                    )}
                    {host.coursesNote && (
                      <div className="rounded-2xl border border-[#E8DFDB] bg-white p-4">
                        <p className="font-bold text-[#970D38]">Video Lessons</p>
                        <p className="mt-1 font-semibold text-[#24171C]">{host.coursesNote}</p>
                      </div>
                    )}
                    {host.membershipNote && (
                      <div className="rounded-2xl border border-[#E8DFDB] bg-white p-4">
                        <p className="font-bold text-[#970D38]">Membership</p>
                        <p className="mt-1 font-semibold text-[#24171C]">{host.membershipNote}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Desktop Booking Panel */}
            <aside className="hidden lg:sticky lg:top-24 lg:col-span-4 lg:block">
              <div className="rounded-[28px] border border-[#E8DFDB] bg-white p-6 shadow-md">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#970D38]">
                  Quick Booking Panel
                </p>
                <h2 className="mt-2 text-xl font-bold text-[#24171C]">
                  Schedule with {host.name}
                </h2>
                <p className="mt-2 text-sm text-[#6F6065]">
                  {lowestPaid
                    ? `Paid services starting from ${formatINR(lowestPaid.priceInr)}.`
                    : 'Free discovery sessions available.'}{' '}
                  Payments run via Razorpay UPI with instant calendar confirmation.
                </p>

                <ul className="mt-4 space-y-2 text-xs text-[#24171C]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#27845C]" aria-hidden="true" />
                    24h &amp; 1h automated reminders included
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#27845C]" aria-hidden="true" />
                    OTP guest checkout — no password needed
                  </li>
                </ul>

                {firstService && (
                  <Link
                    to={`/book/${host.username}/${firstService.slug}`}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#970D38] py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#720B2D]"
                  >
                    Book {firstService.title}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Mobile Sticky Bottom CTA */}
      {firstService && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E8DFDB] bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-[#24171C]">{host.name}</p>
              <p className="text-[11px] text-[#6F6065] tabular-nums">
                {firstService.priceInr === 0 ? 'Free' : `From ${formatINR(lowestPaid?.priceInr || firstService.priceInr)}`}
              </p>
            </div>
            <Link
              to={`/book/${host.username}/${firstService.slug}`}
              className="rounded-full bg-[#970D38] px-5 py-2.5 text-xs font-bold text-white"
            >
              Schedule Session
            </Link>
          </div>
        </div>
      )}
    </main>
  )
}
