import React, { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Search } from 'lucide-react'
import { GLOSSARY_ENTRIES } from '../data/resources'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionEyebrow } from '../components/ui/MotionReveal'

const CATEGORIES = ['All', 'Scheduling', 'Payments & Tax', 'Automation', 'Products & Growth'] as const

export const GlossaryPage: React.FC = () => {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All')
  const [activeLetter, setActiveLetter] = useState<string>('All')

  const letters = useMemo(() => {
    const set = new Set(GLOSSARY_ENTRIES.map((g) => g.term[0].toUpperCase()))
    return ['All', ...Array.from(set).sort()]
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return GLOSSARY_ENTRIES.filter((g) => {
      const matchQ =
        !q ||
        g.term.toLowerCase().includes(q) ||
        g.shortDef.toLowerCase().includes(q) ||
        g.explanation.toLowerCase().includes(q)
      const matchCat = category === 'All' || g.category === category
      const matchLetter =
        activeLetter === 'All' || g.term[0].toUpperCase() === activeLetter
      return matchQ && matchCat && matchLetter
    }).sort((a, b) => a.term.localeCompare(b.term))
  }, [query, category, activeLetter])

  return (
    <main id="main-content">
      <PageMeta
        title="Booking & Scheduling Glossary (30 Terms)"
        description="Plain-English definitions of all 30 appointment scheduling, buffer time, UPI, GST invoice, and payout terms used on Meeticulous."
      />

      <section className="border-b border-[#E8DFDB] bg-editorial-grid py-14 sm:py-18">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <SectionEyebrow>30 Verified Terms · Plain English</SectionEyebrow>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#24171C] sm:text-5xl">
            Booking, UPI &amp; scheduling glossary.
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#6F6065] sm:text-lg">
            Every term from Meeticulous’s official 30-term glossary—explained clearly for clinics, coaches, consultants, and solo pros.
          </p>

          <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-[#E8DFDB] bg-white p-5 shadow-xs">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F6065]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  aria-label="Search glossary terms"
                  placeholder="Search buffer time, UPI, GST invoice, no-show..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full rounded-full border border-[#E8DFDB] bg-[#FCF9F5] py-2.5 pl-10 pr-4 text-sm"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      category === cat
                        ? 'bg-[#970D38] text-white'
                        : 'bg-[#FCF9F5] text-[#6F6065] hover:text-[#24171C]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* A-Z Navigation */}
            <div className="flex flex-wrap gap-1.5 border-t border-[#E8DFDB] pt-3">
              {letters.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setActiveLetter(l)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                    activeLetter === l
                      ? 'bg-[#24171C] text-white'
                      : 'bg-[#FCF9F5] text-[#6F6065] hover:bg-[#F4DFE5]'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <p className="mb-6 text-xs font-semibold text-[#6F6065] tabular-nums">
            Showing {filtered.length} of {GLOSSARY_ENTRIES.length} terms
          </p>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <Link
                key={item.slug}
                to={`/glossary/${item.slug}`}
                className="group flex flex-col justify-between rounded-[24px] border border-[#E8DFDB] bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#970D38]/50 hover:shadow-md"
              >
                <div>
                  <span className="rounded-full bg-[#F4DFE5]/65 px-2.5 py-0.5 text-[10px] font-bold text-[#970D38]">
                    {item.category}
                  </span>
                  <h2 className="mt-3 text-xl font-bold text-[#24171C] group-hover:text-[#970D38]">
                    {item.term}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#6F6065]">{item.shortDef}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#970D38]">
                  Read full explanation
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export const GlossaryDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const entry = GLOSSARY_ENTRIES.find((g) => g.slug === slug) || GLOSSARY_ENTRIES[0]
  const related = GLOSSARY_ENTRIES.filter((g) => entry.relatedSlugs.includes(g.slug))

  return (
    <main id="main-content" className="py-12 sm:py-16">
      <PageMeta title={`${entry.term} — Glossary`} description={entry.shortDef} />
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Link
          to="/glossary"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6F6065] hover:text-[#970D38]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Glossary (30 terms)
        </Link>

        <article className="mt-6 rounded-[28px] border border-[#E8DFDB] bg-white p-7 shadow-xs sm:p-10">
          <span className="rounded-full bg-[#F4DFE5] px-3 py-1 text-xs font-bold text-[#970D38]">
            {entry.category}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-[#24171C] sm:text-5xl">{entry.term}</h1>
          <p className="mt-4 text-lg font-medium text-[#24171C]">{entry.shortDef}</p>
          <p className="mt-4 text-base leading-relaxed text-[#6F6065]">{entry.explanation}</p>

          <div className="mt-6 rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#970D38]">
              How Meeticulous handles this
            </p>
            <p className="mt-1.5 text-sm text-[#24171C]">{entry.meeticulousContext}</p>
          </div>
        </article>

        {related.length > 0 && (
          <div className="mt-10">
            <h2 className="text-lg font-bold text-[#24171C]">Related glossary terms</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to={`/glossary/${r.slug}`}
                  className="rounded-2xl border border-[#E8DFDB] bg-white p-4 hover:border-[#970D38]"
                >
                  <p className="text-sm font-bold text-[#24171C]">{r.term}</p>
                  <p className="mt-1 text-xs text-[#6F6065] line-clamp-2">{r.shortDef}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
