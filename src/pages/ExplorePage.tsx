import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, MapPin, Search, SlidersHorizontal, Video } from 'lucide-react'
import { ALL_MARKETPLACE_SERVICES, EXPERTS_DATA } from '../data/experts'
import { formatINR } from '../utils/format'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionEyebrow } from '../components/ui/MotionReveal'
import { HostBadgeArtwork } from '../components/badges/HostBadgeArtwork'

type PriceFilter = 'all' | 'free' | 'paid'
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'duration'

export const ExplorePage: React.FC = () => {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all')
  const [sortBy, setSortBy] = useState<SortOption>('featured')

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(ALL_MARKETPLACE_SERVICES.map((r) => r.service.category)))],
    [],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const rows = ALL_MARKETPLACE_SERVICES.filter(({ host, service }) => {
      const matchesQuery =
        !q ||
        service.title.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q) ||
        host.name.toLowerCase().includes(q) ||
        host.title.toLowerCase().includes(q)
      const matchesCat = category === 'All' || service.category === category
      const matchesPrice =
        priceFilter === 'all' ||
        (priceFilter === 'free' && service.priceInr === 0) ||
        (priceFilter === 'paid' && service.priceInr > 0)
      return matchesQuery && matchesCat && matchesPrice
    })

    return [...rows].sort((a, b) => {
      if (sortBy === 'price-asc') return a.service.priceInr - b.service.priceInr
      if (sortBy === 'price-desc') return b.service.priceInr - a.service.priceInr
      if (sortBy === 'duration') return a.service.durationMinutes - b.service.durationMinutes
      return 0
    })
  }, [query, category, priceFilter, sortBy])

  return (
    <main id="main-content">
      <PageMeta
        title="Explore Experts & Book 1:1 Services"
        description="Browse real 1:1 consultations, system design sessions, resume reviews, AI support, SEO audits, and fitness coaching on Meeticulous."
      />

      <section className="border-b border-[#E8DFDB] bg-editorial-grid py-14 sm:py-18">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <SectionEyebrow>Experts Marketplace · Verified Directory</SectionEyebrow>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-[-0.035em] text-[#24171C] sm:text-5xl">
            Find your perfect expert.
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#6F6065] sm:text-lg">
            Book 1:1 services with real Meeticulous hosts—including System Design Sessions, Resume &amp; Portfolio Reviews, Technical Support for AI Development, and SEO Consultations.
          </p>

          {/* Featured Hosts Row */}
          <div className="mt-8 flex flex-wrap gap-3">
            {EXPERTS_DATA.map((host) => (
              <Link
                key={host.username}
                to={`/${host.username}`}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#E8DFDB] bg-white px-3.5 py-2 text-xs font-bold text-[#24171C] shadow-xs transition hover:border-[#970D38]"
              >
                {host.photo ? (
                  <img
                    src={host.photo}
                    alt={host.name}
                    className="h-6 w-6 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F4DFE5] text-[10px] font-bold text-[#970D38]">
                    {host.initials}
                  </span>
                )}
                <span>{host.name}</span>
                <span className="text-[#6F6065] font-medium">
                  · {host.servicesCount} {host.servicesCount === 1 ? 'service' : 'services'}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          {/* Search & Filters Toolbar */}
          <div className="rounded-3xl border border-[#E8DFDB] bg-white p-4 shadow-xs sm:p-5">
            <div className="grid gap-3 md:grid-cols-12 md:items-center">
              <div className="relative md:col-span-5">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F6065]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  aria-label="Search services or experts"
                  placeholder="Search System Design, Resume Review, SEO, AI..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full rounded-full border border-[#E8DFDB] bg-[#FCF9F5] py-2.5 pl-10 pr-4 text-sm text-[#24171C] placeholder:text-[#6F6065]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 md:col-span-4">
                {(['all', 'free', 'paid'] as PriceFilter[]).map((pf) => (
                  <button
                    key={pf}
                    type="button"
                    onClick={() => setPriceFilter(pf)}
                    className={`rounded-full px-3.5 py-2 text-xs font-bold capitalize transition ${
                      priceFilter === pf
                        ? 'bg-[#970D38] text-white'
                        : 'border border-[#E8DFDB] bg-[#FCF9F5] text-[#24171C]'
                    }`}
                  >
                    {pf === 'all' ? 'All Prices' : pf === 'free' ? 'Free (₹0)' : 'Paid'}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 md:col-span-3 md:justify-end">
                <SlidersHorizontal className="h-4 w-4 text-[#6F6065]" aria-hidden="true" />
                <label className="sr-only" htmlFor="sort-select">
                  Sort services
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="rounded-full border border-[#E8DFDB] bg-[#FCF9F5] px-3.5 py-2 text-xs font-semibold text-[#24171C]"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="duration">Duration: Shortest first</option>
                </select>
              </div>
            </div>

            {/* Category Tabs */}
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#E8DFDB] pt-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    category === cat
                      ? 'bg-[#24171C] text-white'
                      : 'bg-[#FCF9F5] text-[#6F6065] hover:bg-[#F4DFE5]/60 hover:text-[#970D38]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between text-xs font-semibold text-[#6F6065]">
            <p className="tabular-nums">{filtered.length} verified services found</p>
            {(query || category !== 'All' || priceFilter !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setCategory('All')
                  setPriceFilter('all')
                }}
                className="font-bold text-[#970D38] hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Results Grid */}
          {filtered.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-[#E8DFDB] bg-white p-12 text-center">
              <p className="text-lg font-bold text-[#24171C]">No matching services found</p>
              <p className="mt-1 text-sm text-[#6F6065]">
                Try clearing your search or switching back to All Prices.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setCategory('All')
                  setPriceFilter('all')
                }}
                className="mt-4 rounded-full bg-[#970D38] px-5 py-2.5 text-xs font-bold text-white"
              >
                Show all {ALL_MARKETPLACE_SERVICES.length} services
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map(({ host, service }) => (
                <article
                  key={`${host.username}-${service.slug}`}
                  className="flex flex-col justify-between rounded-[24px] border border-[#E8DFDB] bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(114,11,45,0.09)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <Link to={`/${host.username}`} className="flex items-center gap-3 group">
                        {host.photo ? (
                          <img
                            src={host.photo}
                            alt={host.name}
                            loading="lazy"
                            className="h-11 w-11 rounded-full object-cover border border-[#E8DFDB]"
                          />
                        ) : (
                          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F4DFE5] text-xs font-bold text-[#970D38]">
                            {host.initials}
                          </span>
                        )}
                        <div>
                          <p className="text-sm font-bold text-[#24171C] group-hover:text-[#970D38]">
                            {host.name}
                          </p>
                          <p className="flex items-center gap-1 text-xs text-[#6F6065]">
                            {host.title} · <MapPin className="h-3 w-3" aria-hidden="true" />{' '}
                            {host.location}
                          </p>
                        </div>
                      </Link>

                      <div className="flex items-center gap-1">
                        {host.badges.slice(0, 3).map((b) => (
                          <HostBadgeArtwork key={b} slug={b} size="sm" useOfficialAsset={false} />
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      <span className="rounded-full bg-[#FCF9F5] border border-[#E8DFDB] px-2.5 py-0.5 text-[10px] font-bold text-[#6F6065]">
                        {service.category}
                      </span>
                      {service.isNew && (
                        <span className="rounded-full bg-[#27845C]/12 px-2.5 py-0.5 text-[10px] font-bold text-[#27845C]">
                          New
                        </span>
                      )}
                    </div>

                    <h2 className="mt-3 text-lg font-bold text-[#24171C]">
                      <Link
                        to={`/${host.username}/${service.slug}`}
                        className="hover:text-[#970D38]"
                      >
                        {service.title}
                      </Link>
                    </h2>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#6F6065]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#E8DFDB] pt-4">
                    <div className="flex items-center justify-between text-xs text-[#6F6065]">
                      <span className="inline-flex items-center gap-1 font-medium tabular-nums">
                        <Clock className="h-3.5 w-3.5 text-[#970D38]" aria-hidden="true" />
                        {service.durationMinutes} min
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium">
                        <Video className="h-3.5 w-3.5 text-[#27845C]" aria-hidden="true" />
                        {service.mode}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="text-lg font-extrabold text-[#24171C] tabular-nums">
                        {service.priceInr === 0 ? 'Free' : formatINR(service.priceInr)}
                      </span>
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/${host.username}/${service.slug}`}
                          className="rounded-full border border-[#E8DFDB] px-3.5 py-2 text-xs font-bold text-[#24171C] hover:border-[#970D38]"
                        >
                          Details
                        </Link>
                        <Link
                          to={`/book/${host.username}/${service.slug}`}
                          className="inline-flex items-center gap-1 rounded-full bg-[#970D38] px-4 py-2 text-xs font-bold text-white hover:bg-[#720B2D]"
                        >
                          Book
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
