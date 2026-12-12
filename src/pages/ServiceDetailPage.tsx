import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, IndianRupee, ShieldCheck, Video } from 'lucide-react'
import { ALL_MARKETPLACE_SERVICES, getServiceByHostAndSlug } from '../data/experts'
import { formatINR } from '../utils/format'
import { PageMeta } from '../components/ui/PageMeta'
import { HostBadgeArtwork } from '../components/badges/HostBadgeArtwork'

export const ServiceDetailPage: React.FC = () => {
  const { username, serviceSlug } = useParams<{ username: string; serviceSlug: string }>()
  const match =
    (username && serviceSlug && getServiceByHostAndSlug(username, serviceSlug)) ||
    ALL_MARKETPLACE_SERVICES[0]

  const { host, service } = match
  const platformFee = service.priceInr >= 300 ? 10 : 0

  return (
    <main id="main-content">
      <PageMeta
        title={`${service.title} with ${host.name}`}
        description={service.description}
      />

      <section className="border-b border-[#E8DFDB] bg-editorial-grid py-12 sm:py-18">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <Link
            to={`/${host.username}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6F6065] hover:text-[#970D38]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to {host.name}
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="rounded-[28px] border border-[#E8DFDB] bg-white p-7 shadow-xs lg:col-span-7 sm:p-9">
              <div className="flex items-center gap-3">
                {host.photo ? (
                  <img
                    src={host.photo}
                    alt={host.name}
                    className="h-12 w-12 rounded-full object-cover border border-[#E8DFDB]"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F4DFE5] text-sm font-bold text-[#970D38]">
                    {host.initials}
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <Link to={`/${host.username}`} className="text-sm font-bold text-[#24171C] hover:text-[#970D38]">
                      {host.name}
                    </Link>
                    {host.badges.map((b) => (
                      <HostBadgeArtwork key={b} slug={b} size="sm" useOfficialAsset={false} />
                    ))}
                  </div>
                  <p className="text-xs text-[#6F6065]">{host.title} · {host.location}</p>
                </div>
              </div>

              <span className="mt-5 inline-block rounded-full bg-[#F4DFE5] px-3 py-1 text-[11px] font-bold text-[#970D38]">
                {service.category}
              </span>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#24171C] sm:text-4xl">
                {service.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#6F6065]">{service.description}</p>

              <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-4 text-xs">
                <div>
                  <p className="text-[#6F6065]">Duration</p>
                  <p className="mt-1 flex items-center gap-1 font-bold text-[#24171C] tabular-nums">
                    <Clock className="h-3.5 w-3.5 text-[#970D38]" aria-hidden="true" />
                    {service.durationMinutes} min
                  </p>
                </div>
                <div>
                  <p className="text-[#6F6065]">Format</p>
                  <p className="mt-1 flex items-center gap-1 font-bold text-[#24171C]">
                    <Video className="h-3.5 w-3.5 text-[#27845C]" aria-hidden="true" />
                    {service.mode}
                  </p>
                </div>
                <div>
                  <p className="text-[#6F6065]">Price</p>
                  <p className="mt-1 flex items-center gap-1 font-bold text-[#970D38] tabular-nums">
                    <IndianRupee className="h-3.5 w-3.5" aria-hidden="true" />
                    {service.priceInr === 0 ? 'Free' : formatINR(service.priceInr)}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-2.5 text-sm text-[#24171C]">
                <h2 className="text-base font-bold">Included in every booking</h2>
                <p className="flex items-center gap-2 text-xs text-[#6F6065]">
                  <CheckCircle2 className="h-4 w-4 text-[#27845C]" aria-hidden="true" />
                  Instant calendar invite with unique {service.mode} joining link
                </p>
                <p className="flex items-center gap-2 text-xs text-[#6F6065]">
                  <CheckCircle2 className="h-4 w-4 text-[#27845C]" aria-hidden="true" />
                  Automated 24-hour and 1-hour WhatsApp &amp; email reminders
                </p>
                <p className="flex items-center gap-2 text-xs text-[#6F6065]">
                  <ShieldCheck className="h-4 w-4 text-[#27845C]" aria-hidden="true" />
                  Standard cancellation refunds: 24h+ ahead 100%, 6–24h 50%
                </p>
              </div>
            </div>

            {/* Summary & CTA Card */}
            <div className="rounded-[28px] border border-[#E8DFDB] bg-white p-7 shadow-md lg:col-span-5">
              <h2 className="text-xl font-bold text-[#24171C]">Fee breakdown</h2>
              <div className="mt-4 space-y-2 text-sm tabular-nums">
                <div className="flex justify-between text-[#6F6065]">
                  <span>Session price</span>
                  <span className="font-bold text-[#24171C]">
                    {service.priceInr === 0 ? '₹0 (Free)' : formatINR(service.priceInr)}
                  </span>
                </div>
                <div className="flex justify-between text-[#6F6065]">
                  <span>Guest Platform Fee (GST incl.)</span>
                  <span className="font-bold text-[#24171C]">{formatINR(platformFee)}</span>
                </div>
                <div className="flex justify-between border-t border-[#E8DFDB] pt-3 text-base font-extrabold text-[#24171C]">
                  <span>Total at checkout</span>
                  <span className="text-[#970D38]">
                    {service.priceInr === 0 ? 'Free' : formatINR(service.priceInr + platformFee)}
                  </span>
                </div>
              </div>
              <p className="mt-3 text-xs text-[#6F6065]">
                Platform Fee (₹10, ₹8.47 + ₹1.53 GST) applies only on appointments of ₹300 or more.
              </p>

              <Link
                to={`/book/${host.username}/${service.slug}`}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#970D38] py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#720B2D]"
              >
                Select Date &amp; Time
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
