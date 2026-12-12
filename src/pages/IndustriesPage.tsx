import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import { EXTRA_PROFESSIONS, INDUSTRIES_DATA } from '../data/industries'
import type { IndustrySpec } from '../types'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionEyebrow } from '../components/ui/MotionReveal'

const CATEGORIES: ('All' | IndustrySpec['category'])[] = [
  'All',
  'Medical Specialists',
  'Advisory & Firms',
  'Health & Wellness',
  'Creators & Educators',
  'Venues & Experiences',
]

export const IndustriesPage: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<'All' | IndustrySpec['category']>('All')

  const filtered =
    selectedCat === 'All'
      ? INDUSTRIES_DATA
      : INDUSTRIES_DATA.filter((item) => item.category === selectedCat)

  return (
    <main id="main-content">
      <PageMeta
        title="Industries & Solutions — Built Around Your Profession"
        description="Explore tailored appointment scheduling, upfront UPI payment, and WhatsApp reminder workflows for dentists, doctors, consultants, coaches, CAs, architects, and 35+ professions."
      />

      <section className="border-b border-[#E8DFDB] bg-editorial-grid py-14 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <SectionEyebrow>35+ Professions Across India</SectionEyebrow>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-[-0.035em] text-[#24171C] sm:text-6xl">
            Built around how{' '}
            <span className="font-editorial italic font-normal text-[#970D38]">
              your practice
            </span>{' '}
            actually works.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#6F6065] sm:text-lg">
            Whether you run a dental clinic, a tax advisory desk, 1:1 executive coaching, or a coworking cabin, Meeticulous adapts buffers, session lengths, and upfront UPI flows to your workflow.
          </p>

          {/* Category Filter Chips */}
          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  selectedCat === cat
                    ? 'bg-[#970D38] text-white shadow-xs'
                    : 'border border-[#E8DFDB] bg-white text-[#24171C] hover:border-[#970D38]/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((ind) => (
              <article
                key={ind.slug}
                className="group flex flex-col overflow-hidden rounded-[26px] border border-[#E8DFDB] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(114,11,45,0.10)]"
              >
                <div className="relative h-60 overflow-hidden bg-[#F4DFE5]">
                  <img
                    src={ind.image}
                    alt={ind.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Floating Appointment Slot Overlay */}
                  <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/60 bg-white/94 p-3 shadow-md backdrop-blur-md">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="truncate font-bold text-[#24171C]">
                        {ind.sampleService.title}
                      </span>
                      <span className="shrink-0 rounded-full bg-[#970D38] px-2.5 py-0.5 text-[11px] font-bold text-white tabular-nums">
                        ₹{ind.sampleService.price}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2 text-[11px] text-[#6F6065]">
                      <Clock className="h-3 w-3 text-[#970D38]" aria-hidden="true" />
                      <span>{ind.sampleService.duration}</span>
                      <span>·</span>
                      <span>{ind.sampleService.mode}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#970D38]">
                      {ind.category}
                    </span>
                    <h2 className="mt-1.5 text-2xl font-bold text-[#24171C]">{ind.name}</h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#6F6065]">
                      <strong className="text-[#24171C]">Challenge:</strong> {ind.problem}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#27845C]">
                      <strong>With Meeticulous:</strong> {ind.benefit}
                    </p>
                  </div>

                  <Link
                    to={`/for/${ind.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#970D38] hover:text-[#720B2D]"
                  >
                    View {ind.name} workflow
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Complete Directory of All Sitemap Professions */}
          <div className="mt-16 rounded-[28px] border border-[#E8DFDB] bg-[#F6EFE7]/75 p-7 sm:p-10">
            <h2 className="text-2xl font-extrabold text-[#24171C]">
              More specialized profession pages
            </h2>
            <p className="mt-2 text-sm text-[#6F6065]">
              Every profession listed on Meeticulous has a dedicated booking page template ready to launch.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {EXTRA_PROFESSIONS.map((p) => (
                <Link
                  key={p.slug}
                  to={`/for/${p.slug}`}
                  className="flex items-center justify-between rounded-2xl border border-[#E8DFDB] bg-white px-4 py-3 text-sm font-semibold text-[#24171C] transition hover:border-[#970D38] hover:text-[#970D38]"
                >
                  <span>{p.name}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
